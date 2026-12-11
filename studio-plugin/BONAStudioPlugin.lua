-- BONA Roblox Studio Plugin
-- Install: Roblox Studio > Plugins > Plugins Folder, then place this file in a Plugin Script.
-- This plugin edits scripts in YOUR OWN Studio experience. It does not inject into the Roblox client.

local Selection = game:GetService("Selection")
local ChangeHistoryService = game:GetService("ChangeHistoryService")

local toolbar = plugin:CreateToolbar("BONA")
local openButton = toolbar:CreateButton("BONA Editor", "Open the BONA Luau script editor", "rbxassetid://4483362458")
openButton.ClickableWhenViewportHidden = true

local widgetInfo = DockWidgetPluginGuiInfo.new(
    Enum.InitialDockState.Float,
    false,
    false,
    620,
    480,
    380,
    300
)

local widget = plugin:CreateDockWidgetPluginGui("BONA_LUAU_EDITOR", widgetInfo)
widget.Title = "BONA Luau Editor"

local root = Instance.new("Frame")
root.Name = "Root"
root.Size = UDim2.fromScale(1, 1)
root.BackgroundColor3 = Color3.fromRGB(13, 14, 21)
root.BorderSizePixel = 0
root.Parent = widget

local title = Instance.new("TextLabel")
title.Size = UDim2.new(1, -24, 0, 38)
title.Position = UDim2.fromOffset(12, 8)
title.BackgroundTransparency = 1
title.Text = "BONA  /  STUDIO SCRIPT EDITOR"
title.TextColor3 = Color3.fromRGB(190, 174, 255)
title.Font = Enum.Font.GothamBold
title.TextSize = 14
title.TextXAlignment = Enum.TextXAlignment.Left
title.Parent = root

local editor = Instance.new("TextBox")
editor.Name = "SourceEditor"
editor.Position = UDim2.fromOffset(12, 52)
editor.Size = UDim2.new(1, -24, 1, -112)
editor.BackgroundColor3 = Color3.fromRGB(8, 9, 14)
editor.TextColor3 = Color3.fromRGB(225, 228, 240)
editor.PlaceholderColor3 = Color3.fromRGB(115, 120, 140)
editor.PlaceholderText = "-- Select a Script or LocalScript, then click Load Selected"
editor.ClearTextOnFocus = false
editor.MultiLine = true
editor.TextWrapped = false
editor.TextXAlignment = Enum.TextXAlignment.Left
editor.TextYAlignment = Enum.TextYAlignment.Top
editor.Font = Enum.Font.Code
editor.TextSize = 14
editor.Parent = root

local loadButton = Instance.new("TextButton")
loadButton.Size = UDim2.fromOffset(150, 34)
loadButton.Position = UDim2.new(0, 12, 1, -48)
loadButton.BackgroundColor3 = Color3.fromRGB(43, 39, 69)
loadButton.TextColor3 = Color3.new(1, 1, 1)
loadButton.Font = Enum.Font.GothamSemibold
loadButton.TextSize = 12
loadButton.Text = "Load Selected"
loadButton.Parent = root

local applyButton = Instance.new("TextButton")
applyButton.Size = UDim2.fromOffset(150, 34)
applyButton.Position = UDim2.new(0, 172, 1, -48)
applyButton.BackgroundColor3 = Color3.fromRGB(105, 82, 202)
applyButton.TextColor3 = Color3.new(1, 1, 1)
applyButton.Font = Enum.Font.GothamSemibold
applyButton.TextSize = 12
applyButton.Text = "Apply to Selected"
applyButton.Parent = root

local status = Instance.new("TextLabel")
status.Size = UDim2.new(1, -340, 0, 34)
status.Position = UDim2.new(0, 332, 1, -48)
status.BackgroundTransparency = 1
status.TextColor3 = Color3.fromRGB(140, 215, 175)
status.Font = Enum.Font.Gotham
status.TextSize = 11
status.Text = "Ready • Your Studio project"
status.TextXAlignment = Enum.TextXAlignment.Left
status.Parent = root

local function getSelectedScript()
    for _, item in ipairs(Selection:Get()) do
        if item:IsA("LuaSourceContainer") then
            return item
        end
    end
    return nil
end

loadButton.MouseButton1Click:Connect(function()
    local target = getSelectedScript()
    if not target then
        status.TextColor3 = Color3.fromRGB(255, 150, 150)
        status.Text = "Select a Script or LocalScript first."
        return
    end
    editor.Text = target.Source
    status.TextColor3 = Color3.fromRGB(140, 215, 175)
    status.Text = "Loaded: " .. target:GetFullName()
end)

applyButton.MouseButton1Click:Connect(function()
    local target = getSelectedScript()
    if not target then
        status.TextColor3 = Color3.fromRGB(255, 150, 150)
        status.Text = "Select a Script or LocalScript first."
        return
    end
    local ok, err = pcall(function()
        ChangeHistoryService:SetWaypoint("BONA: Before script update")
        target.Source = editor.Text
        ChangeHistoryService:SetWaypoint("BONA: Updated script")
    end)
    if ok then
        status.TextColor3 = Color3.fromRGB(140, 215, 175)
        status.Text = "Updated: " .. target:GetFullName()
    else
        status.TextColor3 = Color3.fromRGB(255, 150, 150)
        status.Text = "Could not update: " .. tostring(err)
    end
end)

openButton.Click:Connect(function()
    widget.Enabled = not widget.Enabled
end)
