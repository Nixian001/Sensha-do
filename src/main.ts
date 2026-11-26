// import { Logger } from "./logs";

export class GameData
{
    private static _instance: GameData = new GameData();
    private _date:number = 0;
    private _updateAction:Function = console.timeLog;

    constructor() {
        if (GameData._instance)
        {
            throw new Error("ERROR: INSTANTIATION FAILED: Use GameData.getInstance() instead of new!");
        }
        GameData._instance = this;
    }

    public static getInstance():GameData
    {
        return this._instance;
    }

    public getDate():number
    {
        return this._date;
    }

    public PassTurn():void
    {
        this._date += 1;
        console.log(`A new day! today is ${Math.floor(this._date/24)}/${this._date%24}`)
        this._updateAction();
        // Logger.log("about:about", "The Day Passes");
    }

    public SetUpdateFunction(action:Function):void
    {
        this._updateAction = action;
    }

    public Update()
    {
        this._updateAction();
    }
}

declare global {
    interface Window {
        gameData: GameData;
    }
}
window.gameData = GameData.getInstance();

document.getElementById("pass-turn")?.addEventListener("click", () => {GameData.getInstance().PassTurn();});