class dateType
{
    year: number = 0;
    day: number = 0;

    public constructor(y:number,d:number) {
        this.year=y;
        this.day=d;
    }
}

export class GameData
{
    public static readonly instance = new GameData();
    public date:dateType = new dateType(0, 0);
}