let selectedMenuId = 0
const menuButtons = document.getElementsByClassName("menu-button");

function SwitchTab(tabid)
{
    selectedMenuId=tabid;
    UpdateNavbar();
}

function UpdateNavbar()
{
    for (let i = 0; i<menuButtons.length;i++)
    {
        menuButtons[i].classList = "menu-button"
    }
    document.getElementById("menu-option-" + String(selectedMenuId)).classList.add("active")
}