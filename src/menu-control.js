let selectedMenuId = 0
const menuButtons = document.getElementsByClassName("menu-button");
const menuiframe = document.getElementById("right-menu-iframe");
const pages = ["log", "students", "calendar", "summary", "options"];

function SwitchTab(tabid)
{
    selectedMenuId=tabid;
    UpdateNavbar();
}

function UpdateNavbar()
{
    for (let i = 0; i<menuButtons.length;i++)
    {
        menuButtons[i].classList = "menu-button";
    }
    document.getElementById("menu-option-" + String(selectedMenuId)).classList.add("active");
    menuiframe.setAttribute("src", "./pages/" + pages[selectedMenuId-1] + ".html");
}