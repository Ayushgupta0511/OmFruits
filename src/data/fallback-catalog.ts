/**
 * Copy of the shop's Google Sheet, used until the live sheet loads (or if it
 * can't be reached). The site refreshes from the sheet on every visit, so
 * this only needs updating if you want a better fallback.
 */
export const fallbackCsv = `Fruit_ID,Fruit_Name,Unit,Price_Range_INR,In_Stock,Fresh_Today,Image_Filename
1,Alphonso Mango,1 Dozen,600-800,Yes,Yes,mango.jpg
2,Elaichi Banana,1 Dozen,60-80,Yes,No,banana.jpg
3,Shimla Apple,1 kg,160-200,Yes,No,apple.jpg
4,Pomegranate (Anar),1 kg,140-180,Yes,Yes,pomegranate.jpg
5,Papaya,1 Piece,50-70,Yes,No,papaya.jpg
6,Green Grapes,500 g,60-80,Yes,No,grapes.jpg
7,Chikoo,500 g,50-70,No,No,chikoo.jpg
8,Watermelon,1 Piece,60-90,Yes,No,watermelon.jpg
`;
