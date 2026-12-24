export const cardCategories = ['情報提供者','封蝋の印章','追加効果','攻略記事'] as const;
export const categoryGroups = [
 {label:'冒険のはじまり',categories:['初心者ガイド','ストーリー','任務・事件']},
 {label:'探索・収集',categories:['マップ','宝箱','ギミック','探索・収集','実績']},
 {label:'戦闘・育成',categories:['キャラクター','キャラ別コンボ','戦闘システム','編成','育成・装備','素材・アイテム','ボス・敵','高難度コンテンツ']},
 {label:'街の生活',categories:['不動産・ハウジング','盟友・絆','ミニゲーム','レッドヴァイン・カード']},
 {label:'お役立ち',categories:['ガチャ・入手','イベント・報酬','便利情報']}
] as const;
export type PublicCategory = typeof categoryGroups[number]['categories'][number];
export type Category = Exclude<PublicCategory,'レッドヴァイン・カード'> | typeof cardCategories[number];
export const categories: Category[] = categoryGroups.flatMap(g=>[...g.categories] as PublicCategory[]).flatMap(c=>c==='レッドヴァイン・カード'?[...cardCategories]:[c]);
export function isCard(category:string){return (cardCategories as readonly string[]).includes(category);}
export type Entry = {id:string;title:string;category:Category;group:string;description:string;details:string;combo?:string;price:string;code:string;source:string;mapUrl:string;imageUrl:string;recommended:boolean;published:boolean;updated:string;mapId?:string;mapX?:number;mapY?:number};
export type Catalog = {revision:number;updated:string;items:Entry[]};
