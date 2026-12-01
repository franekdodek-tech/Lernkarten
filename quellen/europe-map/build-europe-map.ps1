# Erzeugt js/europe-map.js aus Natural Earth (50m, admin_0_countries, gemeinfrei).
# Aufruf (Windows PowerShell 5.1, kein Node/Python noetig):
#   powershell -File quellen/europe-map/build-europe-map.ps1 -Geojson <pfad>\ne_50m_admin_0_countries.geojson -Out js/europe-map.js
# Optionen: -Tol (Vereinfachungstoleranz in Karteneinheiten), -MinArea (kleinste Flaeche), -Width (Breite der Karte).
param(
  [Parameter(Mandatory = $true)][string]$Geojson,
  [string]$Out = "js/europe-map.js",
  [double]$Tol = 0.35,
  [double]$MinArea = 4,
  [int]$Width = 2000
)

Add-Type -AssemblyName System.Web.Extensions
Add-Type -TypeDefinition @'
using System;
using System.Collections;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Text;
using System.Web.Script.Serialization;

public static class EuMapBuilder
{
    const double RAD = Math.PI / 180.0;
    // Lambert-Kegelprojektion (winkeltreu), Parameter wie in js/europe-map.js
    public const double P1 = 35, P2 = 65, P0 = 52, L0 = 15;
    static double N, F;

    static double Rho(double lat) { return F / Math.Pow(Math.Tan(Math.PI / 4 + lat * RAD / 2), N); }
    static double[] Raw(double lon, double lat)
    {
        double th = N * (lon - L0) * RAD;
        return new double[] { Rho(lat) * Math.Sin(th), Rho(P0) - Rho(lat) * Math.Cos(th) };
    }

    static double Dist2(double[] p, double[] a, double[] b)
    {
        double dx = b[0] - a[0], dy = b[1] - a[1];
        double l2 = dx * dx + dy * dy;
        if (l2 == 0) { double ex = p[0] - a[0], ey = p[1] - a[1]; return ex * ex + ey * ey; }
        double t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2;
        if (t < 0) t = 0; if (t > 1) t = 1;
        double qx = a[0] + t * dx - p[0], qy = a[1] + t * dy - p[1];
        return qx * qx + qy * qy;
    }

    static List<double[]> Simplify(List<double[]> pts, double tol)
    {
        int n = pts.Count;
        if (n < 4) return pts;
        bool[] keep = new bool[n];
        keep[0] = true; keep[n - 1] = true;
        Stack<int[]> st = new Stack<int[]>();
        st.Push(new int[] { 0, n - 1 });
        double t2 = tol * tol;
        while (st.Count > 0)
        {
            int[] r = st.Pop();
            double best = -1; int bi = -1;
            for (int i = r[0] + 1; i < r[1]; i++)
            {
                double d = Dist2(pts[i], pts[r[0]], pts[r[1]]);
                if (d > best) { best = d; bi = i; }
            }
            if (best > t2) { keep[bi] = true; st.Push(new int[] { r[0], bi }); st.Push(new int[] { bi, r[1] }); }
        }
        List<double[]> o = new List<double[]>();
        for (int i = 0; i < n; i++) if (keep[i]) o.Add(pts[i]);
        return o;
    }

    // Sutherland-Hodgman gegen Rechteck
    static List<double[]> ClipEdge(List<double[]> input, int axis, double v, bool keepGreater)
    {
        List<double[]> o = new List<double[]>();
        if (input.Count == 0) return o;
        double[] prev = input[input.Count - 1];
        bool prevIn = keepGreater ? prev[axis] >= v : prev[axis] <= v;
        foreach (double[] cur in input)
        {
            bool curIn = keepGreater ? cur[axis] >= v : cur[axis] <= v;
            if (curIn != prevIn)
            {
                double t = (v - prev[axis]) / (cur[axis] - prev[axis]);
                double[] ip = new double[] { prev[0] + t * (cur[0] - prev[0]), prev[1] + t * (cur[1] - prev[1]) };
                ip[axis] = v;
                o.Add(ip);
            }
            if (curIn) o.Add(cur);
            prev = cur; prevIn = curIn;
        }
        return o;
    }

    static double Area(List<double[]> p)
    {
        double a = 0;
        for (int i = 0; i < p.Count; i++) { double[] u = p[i], w = p[(i + 1) % p.Count]; a += u[0] * w[1] - w[0] * u[1]; }
        return Math.Abs(a) / 2;
    }

    static string Num(long v) { return v.ToString(CultureInfo.InvariantCulture); }

    static string PathOf(List<List<double[]>> rings)
    {
        StringBuilder sb = new StringBuilder();
        foreach (List<double[]> ring in rings)
        {
            long px = 0, py = 0; bool first = true;
            foreach (double[] p in ring)
            {
                long x = (long)Math.Round(p[0]), y = (long)Math.Round(p[1]);
                if (first) { sb.Append("M").Append(Num(x)).Append(" ").Append(Num(y)).Append("l"); first = false; }
                else
                {
                    long dx = x - px, dy = y - py;
                    if (dx == 0 && dy == 0) continue;
                    string a = Num(dx), b = Num(dy);
                    char last = sb[sb.Length - 1];
                    if (dx >= 0 && last != 'l') sb.Append(" ");
                    sb.Append(a);
                    if (dy >= 0) sb.Append(" ");
                    sb.Append(b);
                }
                px = x; py = y;
            }
            sb.Append("z");
        }
        return sb.ToString();
    }

    static string Js(string s) { return "\"" + s.Replace("\\", "\\\\").Replace("\"", "\\\"") + "\""; }

    public static string Build(string geojsonPath, double tol, double minArea, int width, out string report)
    {
        N = Math.Log(Math.Cos(P1 * RAD) / Math.Cos(P2 * RAD)) / Math.Log(Math.Tan(Math.PI / 4 + P2 * RAD / 2) / Math.Tan(Math.PI / 4 + P1 * RAD / 2));
        F = Math.Cos(P1 * RAD) * Math.Pow(Math.Tan(Math.PI / 4 + P1 * RAD / 2), N) / N;

        // Ausschnitt (in projizierten Rohkoordinaten): links Atlantik/Island, rechts Moskau/Schwarzes Meer, oben Nordkap, unten Mittelmeer
        double xmin = Raw(-27, 62)[0];
        double xmax = Raw(49, 50)[0];
        double ytop = Raw(15, 71.8)[1];
        double ybot = Raw(15, 34.2)[1];
        double S = width / (xmax - xmin);
        double H = (ytop - ybot) * S;

        JavaScriptSerializer ser = new JavaScriptSerializer();
        ser.MaxJsonLength = int.MaxValue;
        ser.RecursionLimit = 200;
        Dictionary<string, object> root = (Dictionary<string, object>)ser.DeserializeObject(File.ReadAllText(geojsonPath, Encoding.UTF8));
        object[] feats = (object[])root["features"];

        StringBuilder js = new StringBuilder();
        int totalPts = 0, nCountries = 0, rawPts = 0;
        List<string> items = new List<string>();
        foreach (object fo in feats)
        {
            Dictionary<string, object> f = (Dictionary<string, object>)fo;
            Dictionary<string, object> props = (Dictionary<string, object>)f["properties"];
            string id = Convert.ToString(props["ADM0_A3"]);
            string name = Convert.ToString(props["NAME"]);
            if (id == "GRL" || id == "ATA") continue;
            Dictionary<string, object> g = (Dictionary<string, object>)f["geometry"];
            string type = Convert.ToString(g["type"]);
            List<object[]> polys = new List<object[]>();
            object[] coords = (object[])g["coordinates"];
            if (type == "Polygon") polys.Add(coords);
            else foreach (object po in coords) polys.Add((object[])po);

            List<List<double[]>> outRings = new List<List<double[]>>();
            foreach (object[] poly in polys)
            {
                object[] ext = (object[])poly[0]; // nur Aussenring (Seen/Loecher werden nicht gebraucht)
                List<double[]> pts = new List<double[]>();
                foreach (object po in ext)
                {
                    object[] c = (object[])po;
                    double lon = Convert.ToDouble(c[0], CultureInfo.InvariantCulture), lat = Convert.ToDouble(c[1], CultureInfo.InvariantCulture);
                    pts.Add(Raw(lon, lat));
                }
                rawPts += pts.Count;
                if (pts.Count > 1 && pts[0][0] == pts[pts.Count - 1][0] && pts[0][1] == pts[pts.Count - 1][1]) pts.RemoveAt(pts.Count - 1);
                // grober Vorfilter: ganz ausserhalb?
                double minx = double.MaxValue, maxx = double.MinValue, miny = double.MaxValue, maxy = double.MinValue;
                foreach (double[] p in pts) { if (p[0] < minx) minx = p[0]; if (p[0] > maxx) maxx = p[0]; if (p[1] < miny) miny = p[1]; if (p[1] > maxy) maxy = p[1]; }
                if (maxx < xmin || minx > xmax || maxy < ybot || miny > ytop) continue;
                List<double[]> c1 = ClipEdge(pts, 0, xmin, true);
                c1 = ClipEdge(c1, 0, xmax, false);
                c1 = ClipEdge(c1, 1, ybot, true);
                c1 = ClipEdge(c1, 1, ytop, false);
                if (c1.Count < 3) continue;
                // in Karteneinheiten (y nach unten)
                List<double[]> u = new List<double[]>();
                foreach (double[] p in c1) u.Add(new double[] { (p[0] - xmin) * S, (ytop - p[1]) * S });
                if (Area(u) < minArea) continue;
                List<double[]> sm = Simplify(u, tol);
                if (sm.Count < 3) continue;
                if (Area(sm) < minArea) continue;
                totalPts += sm.Count;
                outRings.Add(sm);
            }
            if (outRings.Count == 0) continue;
            nCountries++;
            items.Add("{id:" + Js(id) + ",n:" + Js(name) + ",d:" + Js(PathOf(outRings)) + "}");
        }

        js.AppendLine("/*");
        js.AppendLine(" * Wiederverwendbare Europakarte (Laender-Umrisse) fuer die Lerneinheiten.");
        js.AppendLine(" * Quelle:  Natural Earth, ne_50m_admin_0_countries (Public Domain, naturalearthdata.com),");
        js.AppendLine(" *          Auswahl: Aussenringe aller Laender im Ausschnitt, ohne Gronland/Antarktis.");
        js.AppendLine(" * Aufloesung: 1:50m, danach vereinfacht (Douglas-Peucker, Toleranz " + tol.ToString(CultureInfo.InvariantCulture) + " Karteneinheiten, Inseln < " + minArea.ToString(CultureInfo.InvariantCulture) + " Einheiten^2 entfernt),");
        js.AppendLine(" *          auf den Europa-Ausschnitt zugeschnitten, Koordinaten auf ganze Zahlen gerundet.");
        js.AppendLine(" * Projektion: Lambert-Kegelprojektion (winkeltreu), Standardparallelen 35/65, Zentrum 52N 15E.");
        js.AppendLine(" * Erzeugt mit quellen/europe-map/build-europe-map.ps1 - nicht von Hand bearbeiten.");
        js.AppendLine(" * API: EUROPE_MAP.project(lon, lat) -> [x, y] in Karteneinheiten (viewBox 0 0 width height).");
        js.AppendLine(" */");
        js.AppendLine("(function () {");
        js.AppendLine("  var RAD = Math.PI / 180, P1 = " + P1 + ", P2 = " + P2 + ", P0 = " + P0 + ", L0 = " + L0 + ";");
        js.AppendLine("  var N = Math.log(Math.cos(P1 * RAD) / Math.cos(P2 * RAD)) / Math.log(Math.tan(Math.PI / 4 + P2 * RAD / 2) / Math.tan(Math.PI / 4 + P1 * RAD / 2));");
        js.AppendLine("  var F = Math.cos(P1 * RAD) * Math.pow(Math.tan(Math.PI / 4 + P1 * RAD / 2), N) / N;");
        js.AppendLine("  function rho(lat) { return F / Math.pow(Math.tan(Math.PI / 4 + lat * RAD / 2), N); }");
        js.AppendLine("  var XMIN = " + xmin.ToString("R", CultureInfo.InvariantCulture) + ", YTOP = " + ytop.ToString("R", CultureInfo.InvariantCulture) + ", S = " + S.ToString("R", CultureInfo.InvariantCulture) + ";");
        js.AppendLine("  window.EUROPE_MAP = {");
        js.AppendLine("    width: " + width + ", height: " + ((int)Math.Round(H)) + ",");
        js.AppendLine("    source: \"Natural Earth 1:50m admin_0_countries, vereinfacht\",");
        js.AppendLine("    project: function (lon, lat) {");
        js.AppendLine("      var th = N * (lon - L0) * RAD;");
        js.AppendLine("      return [(rho(lat) * Math.sin(th) - XMIN) * S, (YTOP - (rho(P0) - rho(lat) * Math.cos(th))) * S];");
        js.AppendLine("    },");
        js.AppendLine("    countries: [");
        js.AppendLine("      " + string.Join(",\n      ", items.ToArray()));
        js.AppendLine("    ]");
        js.AppendLine("  };");
        js.AppendLine("})();");
        report = string.Format("Laender: {0}, Rohpunkte: {1}, Punkte nach Vereinfachung: {2}, Breite x Hoehe: {3} x {4}", nCountries, rawPts, totalPts, width, (int)Math.Round(H));
        return js.ToString();
    }
}
'@ -ReferencedAssemblies System.Web.Extensions

$report = ""
$text = [EuMapBuilder]::Build((Resolve-Path $Geojson).Path, $Tol, $MinArea, $Width, [ref]$report)
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[IO.File]::WriteAllText([IO.Path]::GetFullPath($Out), ($text -replace "`r`n", "`n"), $utf8NoBom)
Write-Output $report
Write-Output ("Geschrieben: {0} ({1:N0} Byte)" -f $Out, (Get-Item $Out).Length)
