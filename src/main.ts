export class GameData
{
    public static readonly instance = new GameData();
    public date:number = 0;

    constructor() {
        this.date = 0;
    }

    /**
     * PassTurn
     */
    public PassTurn() {
        this.date++;
    }
}

document.getElementById("pass-turn")?.addEventListener("click", GameData.instance.PassTurn);