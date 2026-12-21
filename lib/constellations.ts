export interface Constellation {
  name: string;
  english: string;
  description: string;
  stars: ReadonlyArray<readonly [number, number]>;
  lines: ReadonlyArray<readonly [number, number]>;
}

// Schematic positions of the familiar bright-star patterns, not a navigational sky chart.
export const constellations: readonly Constellation[] = [
 {name:'카시오페이아자리',english:'CASSIOPEIA',description:'북쪽 하늘에서 W자 모양으로 빛나는 별자리예요.',stars:[[9,32],[27,68],[46,29],[65,63],[91,35]],lines:[[0,1],[1,2],[2,3],[3,4]]},
 {name:'북두칠성',english:'THE BIG DIPPER',description:'큰곰자리의 일부로, 국자 모양의 일곱 별이에요.',stars:[[9,55],[20,40],[32,38],[45,48],[58,42],[80,34],[83,72]],lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]},
 {name:'오리온자리',english:'ORION',description:'나란한 세 별이 사냥꾼의 허리띠를 이루는 겨울 별자리예요.',stars:[[19,15],[75,16],[43,41],[51,45],[59,49],[22,78],[79,82]],lines:[[0,1],[0,2],[1,4],[2,3],[3,4],[2,5],[4,6],[5,6]]},
 {name:'양자리',english:'ARIES',description:'황도 12궁의 하나로, 굽은 뿔처럼 이어진 별들이 특징이에요.',stars:[[11,62],[36,52],[55,42],[70,35],[88,31]],lines:[[0,1],[1,2],[2,3],[3,4]]},
 {name:'황소자리',english:'TAURUS',description:'밝은 알데바란과 V자 형태의 얼굴이 눈에 띄는 별자리예요.',stars:[[8,19],[39,44],[56,58],[78,33],[92,12],[84,79]],lines:[[0,1],[1,2],[2,3],[3,4],[2,5]]},
 {name:'쌍둥이자리',english:'GEMINI',description:'밝은 두 별 카스토르와 폴룩스가 쌍둥이의 머리를 나타내요.',stars:[[26,13],[63,13],[28,36],[62,38],[17,61],[42,78],[60,61],[84,80]],lines:[[0,2],[2,4],[2,5],[1,3],[3,6],[3,7],[2,3]]},
 {name:'게자리',english:'CANCER',description:'희미한 별들이 거꾸로 선 Y자 형태로 이어지는 별자리예요.',stars:[[50,14],[48,45],[19,78],[80,78],[48,86]],lines:[[0,1],[1,2],[1,3],[1,4]]},
 {name:'사자자리',english:'LEO',description:'물음표를 뒤집은 갈기와 삼각형 몸통이 사자를 닮았어요.',stars:[[29,80],[18,61],[23,37],[39,20],[52,30],[43,49],[72,58],[91,80]],lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,7],[7,6],[6,5]]},
 {name:'처녀자리',english:'VIRGO',description:'밝은 스피카가 두드러지는 넓은 봄철 별자리예요.',stars:[[12,27],[35,39],[57,19],[56,53],[78,46],[90,67],[48,82]],lines:[[0,1],[1,2],[1,3],[3,4],[4,5],[3,6]]},
 {name:'천칭자리',english:'LIBRA',description:'저울을 닮은 네 개의 주요 별이 만드는 사각형을 찾아보세요.',stars:[[17,32],[71,18],[88,63],[43,77]],lines:[[0,1],[1,2],[2,3],[3,0]]},
 {name:'전갈자리',english:'SCORPIUS',description:'밝은 안타레스와 길게 휘어진 꼬리가 특징인 여름 별자리예요.',stars:[[10,18],[19,32],[30,38],[42,49],[53,62],[61,78],[73,84],[84,75],[91,59]],lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8]]},
 {name:'궁수자리',english:'SAGITTARIUS',description:'주요 별들이 주전자처럼 보이는 여름 은하수의 별자리예요.',stars:[[12,56],[30,43],[43,20],[63,45],[79,49],[88,71],[62,78],[32,72]],lines:[[0,1],[1,2],[2,3],[3,1],[3,4],[4,5],[5,6],[6,7],[7,1]]},
 {name:'염소자리',english:'CAPRICORNUS',description:'어두운 가을 하늘에서 납작한 삼각형처럼 보이는 별자리예요.',stars:[[12,26],[28,45],[44,71],[76,57],[89,34]],lines:[[0,1],[1,2],[2,3],[3,4],[4,0]]},
 {name:'물병자리',english:'AQUARIUS',description:'물을 붓는 사람의 모습으로 그려지는 가을 별자리예요.',stars:[[12,39],[31,31],[50,45],[68,34],[82,49],[66,61],[78,79]],lines:[[0,1],[1,2],[2,3],[3,4],[3,5],[5,6]]},
 {name:'물고기자리',english:'PISCES',description:'두 물고기가 긴 끈으로 연결된 모습의 황도 별자리예요.',stars:[[12,21],[21,12],[32,19],[29,30],[17,31],[39,41],[57,50],[77,66],[89,56],[91,76]],lines:[[0,1],[1,2],[2,3],[3,4],[4,0],[3,5],[5,6],[6,7],[7,8],[7,9]]},
];

export function constellationState(count: number) {
 let start = 0;
 for (let i=0; i<constellations.length; i++) {
   const end = start + constellations[i].stars.length;
   if (count <= end || i === constellations.length - 1) return {index:i, start, end, progress:Math.min(Math.max(count-start,0),constellations[i].stars.length)};
   start = end;
 }
 throw new Error('No constellations configured');
}
export function constellationStart(index:number) { return constellations.slice(0,index).reduce((sum,c)=>sum+c.stars.length,0); }
