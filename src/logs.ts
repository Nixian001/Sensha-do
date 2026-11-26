import { GameData } from "./main";

const GD:GameData = (window.parent as Window & { gameData:GameData }).gameData;

export class Logger
{
    private static _instance:Logger = new Logger();
    private _logs:string = ";"
    
    private constructor()
    {
        if (Logger._instance)
        {
            throw new Error("ERROR: INSTANTIATION FAILED: Use Logger.getInstance() instead of new!");
        }
        
        Logger._instance = this;
    }
    
    public static getInstance(): Logger
    {
        return this._instance;
    }

    public static log(icon:string, text:string)
    {
        const txt:string = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec consectetur nisi turpis, et ornare nisl facilisis ac. Phasellus quis dolor pharetra, convallis massa non, commodo elit. Pellentesque euismod est condimentum, elementum mauris id, blandit dui. Maecenas ullamcorper erat vel odio fringilla, rutrum consectetur tellus lacinia. Ut et justo vel ligula mattis euismod. Ut pharetra lacinia ultrices. Nam dapibus ante vitae tellus faucibus fermentum. Fusce rutrum maximus nulla ut placerat. Aliquam maximus scelerisque purus eu consequat. Maecenas rutrum auctor elit sit amet ultricies. Integer cursus mi enim, quis elementum eros vulputate quis. Morbi malesuada sagittis ante, id malesuada odio tristique at.`
        text = txt;

        const logParent:HTMLDivElement = document.getElementById("logs") as HTMLDivElement;
        const newlog:HTMLElement = document.createElement("div");
        newlog.classList = "log-item";
        newlog.innerHTML = `<img href="${icon}" class="log-icon"><div class="log-text"><p>${text}</p></div>`;
        logParent!.appendChild(newlog);
        this._instance._logs = logParent.innerHTML;
    }
    public static UpdateLogs()
    {
        const logParent:HTMLDivElement = document.getElementById("logs") as HTMLDivElement;

        logParent.innerHTML = this._instance._logs;
    }
}

GD.SetUpdateFunction(Logger.UpdateLogs);