import { WorkoutProgram } from '../types';
import heroPilatesImage from '../assets/images/hero_pilates_1796808708990.jpg';
import workoutStrengthImage from '../assets/images/workout_strength_1796808710218.jpg';
import mealBowlImage from '../assets/images/meal_bowl_1796808709350.jpg';

export const HERO_PILATES_IMAGE = heroPilatesImage;
export const WORKOUT_STRENGTH_IMAGE = workoutStrengthImage;
export const MEAL_BOWL_IMAGE = mealBowlImage;

export const WORKOUT_PROGRAMS: WorkoutProgram[] = [
  {
    id: 'pilates-core',
    title: '20 分鐘美式皮拉提斯核心雕塑',
    shortTitle: '墊上皮拉提斯核心雕塑',
    category: 'sculpt',
    categoryLabel: '曲線雕塑',
    durationMin: 20,
    kcal: 180,
    image: HERO_PILATES_IMAGE,
    description:
      '昨天剛完成下肢重訓，今天建議以低衝擊核心收緊與伸展為主，幫助恢復並維持燃脂節奏。',
    exercises: [
      {
        id: 'pilates-1',
        title: '百式呼吸核心啟動',
        focusTag: '呼吸控制',
        durationSec: 40,
        instructions: [
          '仰臥於瑜珈墊上，雙膝屈膝呈桌面式，小腿平行地面。',
          '吐氣捲起肩胛骨離地，雙臂於身體兩側上下穩定拍動。',
          '維持下背輕貼墊面，每五拍吸氣、每五拍吐氣保持節奏。',
        ],
      },
      {
        id: 'pilates-2',
        title: '單腿伸展核心控制',
        focusTag: '核心發力',
        durationSec: 45,
        instructions: [
          '仰臥屈膝抬起雙腳，下背部輕貼瑜珈墊，保持骨盆穩定不晃動。',
          '吐氣時雙手輕抱右膝，左腳往前延伸至 45 度角，肚臍往脊椎方向收緊。',
          '吸氣換邊交替進行，全程保持頸部放鬆，避免用脖子代償出力。',
        ],
      },
      {
        id: 'pilates-3',
        title: '側棒式抬臀雕塑',
        focusTag: '側腹線條',
        durationSec: 40,
        instructions: [
          '側躺以手肘撐地，手肘位於肩膀正下方，雙腳併攏伸直。',
          '核心收緊將髖部向上推離地面，感受下側腰腹與臀側收縮。',
          '緩慢下放不完全觸地後再次推起，維持身體呈一直線。',
        ],
      },
      {
        id: 'pilates-4',
        title: '雙腿畫圈骨盆穩定',
        focusTag: '下腹雕塑',
        durationSec: 45,
        instructions: [
          '雙手放於身體兩側掌心朝下，雙腿併攏向上延伸垂直地面。',
          '核心穩定壓實腰部，雙腿順時針畫小圓後再逆時針回正。',
          '動作幅度以骨盆完全不翻轉為原則，專注下腹深度控制。',
        ],
      },
      {
        id: 'pilates-5',
        title: '天鵝式背部延展',
        focusTag: '美背延展',
        durationSec: 35,
        instructions: [
          '俯臥於墊上，雙手置於胸側，雙腳略寬於髖部貼地。',
          '吸氣時由胸口帶動向上延展脊椎，肩膀遠離耳朵下沉。',
          '吐氣慢慢放回地面，感受上背與腹部前側柔和伸展。',
        ],
      },
      {
        id: 'pilates-6',
        title: '嬰兒式深呼吸放鬆',
        focusTag: '舒緩恢復',
        durationSec: 35,
        instructions: [
          '雙膝微開跪姿，臀部坐向腳跟，雙手向前延伸貼地。',
          '額頭輕放於墊上，深吸氣讓肋骨往兩側擴張。',
          '長吐氣釋放肩頸與下背緊繃，完成今日核心恢復訓練。',
        ],
      },
    ],
  },
  {
    id: 'glute-strength',
    title: '美式蜜桃臀與下肢肌力',
    shortTitle: '美式蜜桃臀與下肢肌力',
    category: 'strength',
    categoryLabel: '重訓肌力',
    durationMin: 30,
    kcal: 280,
    image: WORKOUT_STRENGTH_IMAGE,
    description:
      '搭配啞鈴深蹲與臀橋訓練，先熱身 5 分鐘再進行 4 組循環，有效提升下肢緊實度。',
    exercises: [
      {
        id: 'glute-1',
        title: '彈力帶側步暖身激活',
        focusTag: '臀中肌喚醒',
        durationSec: 45,
        instructions: [
          '雙腳與肩同寬微蹲，保持背部挺直與核心收緊。',
          '向右跨出一步再左腳跟上，全程維持膝蓋朝向腳尖方向。',
          '來回移動保持臀部外側張力，喚醒下肢穩定肌群。',
        ],
      },
      {
        id: 'glute-2',
        title: '啞鈴高腳杯深蹲',
        focusTag: '臀腿主力',
        durationSec: 50,
        instructions: [
          '雙手捧住一顆啞鈴於胸前，雙腳略寬於肩且腳尖微朝外。',
          '吸氣時臀部向後坐並下蹲至大腿平行地面，膝蓋穩定不內夾。',
          '吐氣腳跟踩穩地面推起站直，頂端順勢夾緊臀部。',
        ],
      },
      {
        id: 'glute-3',
        title: '單腳羅馬尼亞硬舉',
        focusTag: '後側鍊雕塑',
        durationSec: 45,
        instructions: [
          '手持啞鈴重心移至單腳，微彎支撐腳膝蓋保持穩定。',
          '髖關節向後推，上半身前傾同時另一腳往後延伸成 T 字形。',
          '感受支撐腳腿後側與臀部拉伸後，發力推髖回正站姿。',
        ],
      },
      {
        id: 'glute-4',
        title: '負重臀橋頂峰收縮',
        focusTag: '蜜桃臀集中',
        durationSec: 45,
        instructions: [
          '仰臥屈膝腳掌踩實地面，將啞鈴橫放於髖關節折痕處。',
          '吐氣腳跟發力將臀部推高至肩髖膝呈一直線，頂端停留 1 秒。',
          '吸氣有控制地緩慢下放，避免腰椎過度反弓。',
        ],
      },
      {
        id: 'glute-5',
        title: '保加利亞分腿蹲',
        focusTag: '單邊穩定',
        durationSec: 45,
        instructions: [
          '後腳背輕放於後方沙發或訓練椅上，前腳跨前保持穩定距離。',
          '身體微前傾約 15 度，垂直下蹲至後膝接近地面。',
          '前腳跟發力推起，專注於前側臀大肌發力感。',
        ],
      },
      {
        id: 'glute-6',
        title: '坐姿鴿式臀肌伸展',
        focusTag: '下肢放鬆',
        durationSec: 40,
        instructions: [
          '坐姿將右腳踝跨放於左大腿膝蓋上方，脊椎向上延伸。',
          '吐氣時胸口輕微前傾，感受右側臀部深層肌肉舒展。',
          '停留三個深呼吸後換邊伸展，幫助肌肉線條更修長。',
        ],
      },
    ],
  },
  {
    id: 'hiit-cardio',
    title: '高強度間歇燃脂 HIIT',
    shortTitle: '高強度間歇燃脂 HIIT',
    category: 'cardio',
    categoryLabel: '有氧燃脂',
    durationMin: 25,
    kcal: 320,
    image: WORKOUT_STRENGTH_IMAGE,
    description:
      '40 秒衝刺搭配 20 秒動態恢復，快速拉高心率並啟動運動後燃脂效應（EPOC）。',
    exercises: [
      {
        id: 'hiit-1',
        title: '開合跳動態升溫',
        focusTag: '心肺暖身',
        durationSec: 40,
        instructions: [
          '雙腳併攏站立，核心微收保持膝蓋彈性。',
          '跳起時雙腳打開同時雙手舉高過頭擊掌，落地輕柔緩衝。',
          '維持均勻呼吸節奏，讓全身關節與心率平穩上升。',
        ],
      },
      {
        id: 'hiit-2',
        title: '登山者核心衝刺',
        focusTag: '全身燃脂',
        durationSec: 40,
        instructions: [
          '高棒式預備姿勢，雙手推地穩固肩胛，身體呈一直線。',
          '雙膝交替快速往胸口方向提膝，骨盆保持穩定不上下彈跳。',
          '保持節奏連貫與腹部緊繃，感受高效率爆汗刺激。',
        ],
      },
      {
        id: 'hiit-3',
        title: '深蹲跳躍爆發循環',
        focusTag: '下肢爆發',
        durationSec: 40,
        instructions: [
          '雙腳與肩同寬下蹲至大腿平行地面，雙手往後擺蓄力。',
          '腳掌發力向上跳躍同時雙臂前擺，落地時順勢屈膝緩衝回到深蹲。',
          '若需保護膝蓋，可改為深蹲起立墊腳尖替代跳躍。',
        ],
      },
      {
        id: 'hiit-4',
        title: '拳擊有氧快速出拳',
        focusTag: '上肢心肺',
        durationSec: 40,
        instructions: [
          '前後弓箭步微蹲站穩，雙拳舉於下顎兩側保護姿勢。',
          '搭配核心轉動快速交替直拳出擊，出拳時吐氣收腹。',
          '保持輕快腳步移動，讓肩背與側腹同步參與燃脂。',
        ],
      },
    ],
  },
  {
    id: 'upper-strength',
    title: '啞鈴上肢線條訓練',
    shortTitle: '啞鈴上肢線條訓練',
    category: 'strength',
    categoryLabel: '重訓肌力',
    durationMin: 25,
    kcal: 210,
    image: WORKOUT_STRENGTH_IMAGE,
    description:
      '針對直角肩、天鵝臂與上背線條設計，使用輕中重量啞鈴塑造緊實優雅的上半身輪廓。',
    exercises: [
      {
        id: 'upper-1',
        title: '啞鈴肩推塑形',
        focusTag: '直角肩鍛鍊',
        durationSec: 45,
        instructions: [
          '站姿雙腳與肩同寬，雙手握啞鈴舉於耳朵兩側，手肘略微內收。',
          '吐氣垂直向上推舉至雙臂接近伸直，避免聳肩或腰部前挺。',
          '吸氣慢速下放回起始高度，維持三角肌持續張力。',
        ],
      },
      {
        id: 'upper-2',
        title: '俯身啞鈴划船',
        focusTag: '緊實美背',
        durationSec: 45,
        instructions: [
          '雙腳微屈俯身約 45 度，背部保持平坦不駝背。',
          '吐氣時將啞鈴沿著大腿方向往腰際拉起，夾緊肩胛骨。',
          '吸氣緩慢下放，感受背闊肌穩定控制重量。',
        ],
      },
      {
        id: 'upper-3',
        title: '啞鈴側平舉',
        focusTag: '肩膀輪廓',
        durationSec: 40,
        instructions: [
          '雙手自然垂放握啞鈴於身側，手肘保持微彎角度。',
          '吐氣由肩部中束發力向兩側抬起至與肩同高，掌心朝下。',
          '頂端停留半秒後控制速度放下，切勿藉助身體晃動甩舉。',
        ],
      },
      {
        id: 'upper-4',
        title: '過頭三頭肌伸展',
        focusTag: '緊實手臂',
        durationSec: 40,
        instructions: [
          '雙手共握一顆啞鈴舉高過頭，大臂貼近耳朵固定不動。',
          '吸氣彎曲手肘將啞鈴往腦後下放，感受手臂後側拉伸。',
          '吐氣由三頭肌發力伸直手臂回頂端，避免手肘外張。',
        ],
      },
    ],
  },
  {
    id: 'bedtime-stretch',
    title: '睡前全身伸展與放鬆',
    shortTitle: '睡前全身伸展與放鬆',
    category: 'balanced',
    categoryLabel: '均衡健康',
    durationMin: 15,
    kcal: 75,
    image: HERO_PILATES_IMAGE,
    description:
      '溫和釋放久坐與訓練後的筋膜緊繃，結合深層腹式呼吸，提升夜間睡眠品質與身體恢復力。',
    exercises: [
      {
        id: 'stretch-1',
        title: '貓牛式脊椎流動',
        focusTag: '脊椎釋壓',
        durationSec: 45,
        instructions: [
          '四足跪姿雙手位於肩膀正下方，膝蓋位於髖部正下方。',
          '吸氣時胸口往前延伸、尾椎輕抬成牛式；吐氣時拱背低頭成貓式。',
          '配合呼吸節奏緩慢重複，釋放整日下背緊繃。',
        ],
      },
      {
        id: 'stretch-2',
        title: '穿針引線肩頸舒展',
        focusTag: '肩背放鬆',
        durationSec: 45,
        instructions: [
          '四足跪姿將右手穿過左腋下向左側延伸，右肩輕放墊面。',
          '左手可往前伸直或輕推地面增加扭轉伸展感。',
          '深呼吸停留 20 秒後換邊，徹底舒緩斜方肌與上背疲勞。',
        ],
      },
      {
        id: 'stretch-3',
        title: '仰臥脊椎螺旋扭轉',
        focusTag: '腰臀舒緩',
        durationSec: 45,
        instructions: [
          '仰臥雙手向兩側打開成 T 字型，右膝抱向胸口。',
          '吐氣時將右膝輕輕倒向左側地面，視線轉向右手指尖。',
          '雙肩保持貼地，停留五個深呼吸後換邊放鬆。',
        ],
      },
    ],
  },
];
