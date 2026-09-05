@echo off
title ShopSphere - Stopping Services
echo ===================================================
echo       ShopSphere E-Commerce Platform Stopper       
echo ===================================================
echo.
echo Stopping services on Port 5001 and Port 5174...
echo (Your Bank project on other ports will NOT be affected)
echo.

powershell -Command "
$ports = @(5001, 5174);
foreach ($p in $ports) {
    try {
        $conns = Get-NetTCPConnection -LocalPort $p -ErrorAction SilentlyContinue;
        if ($conns) {
            $pids = $conns | Select-Object -ExpandProperty OwningProcess -Unique;
            foreach ($procId in $pids) {
                if ($procId -gt 0) {
                    Write-Host ('Stopping PID ' + $procId + ' listening on port ' + $p + '...');
                    Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue;
                }
            }
        } else {
            Write-Host ('Port ' + $p + ' is not running.');
        }
    } catch {
        Write-Host ('Error checking port ' + $p + ': ' + $_.Exception.Message);
    }
}
"

echo.
echo ShopSphere services have been stopped.
echo.
pause
