/** Vietnamese labels for BaZi stems, branches, and ten gods. */

export const STEM_VI = {
  甲: "Giáp",
  乙: "Ất",
  丙: "Bính",
  丁: "Đinh",
  戊: "Mậu",
  己: "Kỷ",
  庚: "Canh",
  辛: "Tân",
  壬: "Nhâm",
  癸: "Quý",
};

export const BRANCH_VI = {
  子: "Tý",
  丑: "Sửu",
  寅: "Dần",
  卯: "Mão",
  辰: "Thìn",
  巳: "Tỵ",
  午: "Ngọ",
  未: "Mùi",
  申: "Thân",
  酉: "Dậu",
  戌: "Tuất",
  亥: "Hợi",
};

export const SHISHEN_VI = {
  比肩: "Tỷ kiên",
  劫财: "Kiếp tài",
  食神: "Thực thần",
  伤官: "Thương quan",
  偏财: "Thiên tài",
  正财: "Chính tài",
  七杀: "Thất sát",
  正官: "Chính quan",
  偏印: "Thiên ấn",
  正印: "Chính ấn",
  元男: "Nhật chủ (nam)",
  元女: "Nhật chủ (nữ)",
};

export const PILLAR_LABELS = {
  年柱: "Niên trụ",
  月柱: "Nguyệt trụ",
  日柱: "Nhật trụ",
  时柱: "Thời trụ",
};

const STEM_ELEMENT = {
  甲: "wood",
  乙: "wood",
  丙: "fire",
  丁: "fire",
  戊: "earth",
  己: "earth",
  庚: "metal",
  辛: "metal",
  壬: "water",
  癸: "water",
};

const BRANCH_ELEMENT = {
  寅: "wood",
  卯: "wood",
  巳: "fire",
  午: "fire",
  辰: "earth",
  戌: "earth",
  丑: "earth",
  未: "earth",
  申: "metal",
  酉: "metal",
  亥: "water",
  子: "water",
};

export function stemElement(stem) {
  return STEM_ELEMENT[stem] ?? "earth";
}

export function branchElement(branch) {
  return BRANCH_ELEMENT[branch] ?? "earth";
}

export function ganZhiVi(ganZhi) {
  if (!ganZhi || ganZhi.length < 2) return ganZhi ?? "";
  const stem = ganZhi[0];
  const branch = ganZhi[1];
  return `${STEM_VI[stem] ?? stem} ${BRANCH_VI[branch] ?? branch}`;
}

export function shiShenVi(label) {
  return SHISHEN_VI[label] ?? label;
}
