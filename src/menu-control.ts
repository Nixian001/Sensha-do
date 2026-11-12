let selectedMenuId:number = 0
const menuButtons:HTMLCollectionOf<HTMLButtonElement> = document.getElementsByClassName("menu-button") as HTMLCollectionOf<HTMLButtonElement>;
const menuiframe:HTMLIFrameElement = document.getElementById("right-menu-iframe") as HTMLIFrameElement;
const pages:Array<String> = ["log", "students", "calendar", "summary", "options"];

function SwitchTab(tabid:number)
{
    selectedMenuId=tabid;
    UpdateNavbar();
}

(window as any).SwitchTab = SwitchTab;

function UpdateNavbar()
{
    for (let i:number = 0; i<menuButtons.length;i++)
    {
        menuButtons[i].classList = "menu-button";
    }
    document.getElementById(`menu-option-${selectedMenuId}`)!.classList.add("active");
    menuiframe.setAttribute("src", "./pages/" + pages[selectedMenuId-1] + ".html");
}