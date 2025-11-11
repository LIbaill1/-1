@echo off
chcp 65001 >nul
echo 正在复制收款码图片...
copy "C:\Users\Administrator\Pictures\B1D4F8F706DD1D700C5CD37FD32243EF.jpg" "payment-qrcode.jpg"
if %errorlevel%==0 (
    echo 收款码图片复制成功！
    echo 文件已保存为: payment-qrcode.jpg
) else (
    echo 复制失败，请检查源文件路径是否正确
    echo 源文件路径: C:\Users\Administrator\Pictures\B1D4F8F706DD1D700C5CD37FD32243EF.jpg
    pause
)
pause

