using System;
using System.IO;
using System.Windows.Forms;
using System.Diagnostics;
using System.Reflection;
class Launcher {
 [STAThread] static void Main() {
  try {
   string dir=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"NineOneStudio");
   Directory.CreateDirectory(dir);
   string path=Path.Combine(dir,"NineOne.html");
   using(var input=Assembly.GetExecutingAssembly().GetManifestResourceStream("NineOne.html"))
   using(var output=File.Create(path)) input.CopyTo(output);
   foreach (var location in new[]{Environment.SpecialFolder.ProgramFilesX86, Environment.SpecialFolder.ProgramFiles, Environment.SpecialFolder.LocalApplicationData}) {
    string edge=Path.Combine(Environment.GetFolderPath(location),@"Microsoft\Edge\Application\msedge.exe");
    if(File.Exists(edge)){Process.Start(edge,"--app=\""+new Uri(path).AbsoluteUri+"\"");return;}
   }
   Process.Start(new ProcessStartInfo(path){UseShellExecute=true});
  } catch(Exception e){MessageBox.Show(e.Message,"NineOne Studio");}
 }
}
