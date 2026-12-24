export const categories = ['情報提供者','封蝋の印章','追加効果','マップ','宝箱','ギミック','キャラ別コンボ','攻略記事'] as const;
export type Category = typeof categories[number];
export type Entry = {id:string;title:string;category:Category;group:string;description:string;details:string;combo?:string;price:string;code:string;source:string;mapUrl:string;imageUrl:string;recommended:boolean;published:boolean;updated:string};
export type Catalog = {revision:number;updated:string;items:Entry[]};
