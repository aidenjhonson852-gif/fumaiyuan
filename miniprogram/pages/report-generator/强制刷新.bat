@echo off
echo 正在强制刷新微信开发者工具缓存...
echo.

echo 1. 清除微信开发者工具缓存...
rd /s /q "%USERPROFILE%\Documents\WeChat Files\Applet\wxafiles" 2>nul
rd /s /q "%APPDATA%\Tencent\微信开发者工具" 2>nul

echo 2. 清除项目缓存...
rd /s /q "c:\Users\limik\CodeBuddy\20251211075209\stroke-rehab-app\miniprogram\project.private.config.json" 2>nul

echo 3. 重新创建配置文件...
echo {"setting":{}} > "c:\Users\limik\CodeBuddy\20251211075209\stroke-rehab-app\miniprogram\project.private.config.json"

echo.
echo ✅ 缓存清理完成！
echo.
echo 请按以下步骤操作：
echo 1. 完全关闭微信开发者工具
echo 2. 重新打开微信开发者工具
echo 3. 重新导入项目：c:\Users\limik\CodeBuddy\20251211075209\stroke-rehab-app
echo 4. 等待编译完成
echo.
pause