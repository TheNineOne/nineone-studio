$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
& $csc /nologo /target:winexe /out:NineOne.exe /reference:System.Windows.Forms.dll /resource:NineOne.html,NineOne.html Launcher.cs
if ($LASTEXITCODE -ne 0) { throw 'Compilation failed' }
