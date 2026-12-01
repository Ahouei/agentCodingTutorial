import { Composition } from 'remotion';
import { Trailer } from './Trailer';
import { TrailerV2 } from './TrailerV2';
import { CLIP01_FRAMES, Clip01 } from './clips/Clip01';
import { CLIP02_FRAMES, Clip02 } from './clips/Clip02';
import { CLIP03_FRAMES, Clip03 } from './clips/Clip03';
import { CLIP04_FRAMES, Clip04 } from './clips/Clip04';
import { CLIP05_FRAMES, Clip05 } from './clips/Clip05';
import { CLIP06_FRAMES, Clip06 } from './clips/Clip06';
import { CLIP07_FRAMES, Clip07 } from './clips/Clip07';
import { CLIP08_FRAMES, Clip08 } from './clips/Clip08';
import { CLIP09_FRAMES, Clip09 } from './clips/Clip09';
import { CLIP10_FRAMES, Clip10 } from './clips/Clip10';
import { CLIP11_FRAMES, Clip11 } from './clips/Clip11';
import { CLIP12_FRAMES, Clip12 } from './clips/Clip12';
import { CLIP13_FRAMES, Clip13 } from './clips/Clip13';
import { CLIP14_FRAMES, Clip14 } from './clips/Clip14';
import { CLIP15_FRAMES, Clip15 } from './clips/Clip15';
import { CLIP16_FRAMES, Clip16 } from './clips/Clip16';
import { CLIP17_FRAMES, Clip17 } from './clips/Clip17';
import { CLIP18_FRAMES, Clip18 } from './clips/Clip18';
import { CLIP19_FRAMES, Clip19 } from './clips/Clip19';
import { CLIP20_FRAMES, Clip20 } from './clips/Clip20';

export const Root = () => (
  <>
    <Composition id="Trailer" component={Trailer} durationInFrames={600} fps={30} width={1080} height={1080} />
    {/* Trailer v2: one film, two languages, two shapes. */}
    <Composition id="TrailerFaSquare" component={TrailerV2} defaultProps={{ lang: 'fa' as const }} durationInFrames={600} fps={30} width={1080} height={1080} />
    <Composition id="TrailerFaVertical" component={TrailerV2} defaultProps={{ lang: 'fa' as const }} durationInFrames={600} fps={30} width={1080} height={1920} />
    <Composition id="TrailerEnSquare" component={TrailerV2} defaultProps={{ lang: 'en' as const }} durationInFrames={600} fps={30} width={1080} height={1080} />
    <Composition id="TrailerEnVertical" component={TrailerV2} defaultProps={{ lang: 'en' as const }} durationInFrames={600} fps={30} width={1080} height={1920} />
    {/* Chapter openers: docs/content-v3/clips/ */}
    <Composition id="Clip01Fa" component={Clip01} defaultProps={{ showBit: true }} durationInFrames={CLIP01_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip02Fa" component={Clip02} defaultProps={{ showBit: true }} durationInFrames={CLIP02_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip03Fa" component={Clip03} defaultProps={{ showBit: true }} durationInFrames={CLIP03_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip04Fa" component={Clip04} defaultProps={{ showBit: true }} durationInFrames={CLIP04_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip05Fa" component={Clip05} defaultProps={{ showBit: true }} durationInFrames={CLIP05_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip06Fa" component={Clip06} defaultProps={{ showBit: true }} durationInFrames={CLIP06_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip07Fa" component={Clip07} defaultProps={{ showBit: true }} durationInFrames={CLIP07_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip08Fa" component={Clip08} defaultProps={{ showBit: true }} durationInFrames={CLIP08_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip09Fa" component={Clip09} defaultProps={{ showBit: true }} durationInFrames={CLIP09_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip10Fa" component={Clip10} defaultProps={{ showBit: true }} durationInFrames={CLIP10_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip11Fa" component={Clip11} defaultProps={{ showBit: true }} durationInFrames={CLIP11_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip12Fa" component={Clip12} defaultProps={{ showBit: true }} durationInFrames={CLIP12_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip13Fa" component={Clip13} defaultProps={{ showBit: true }} durationInFrames={CLIP13_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip14Fa" component={Clip14} defaultProps={{ showBit: true }} durationInFrames={CLIP14_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip15Fa" component={Clip15} defaultProps={{ showBit: true }} durationInFrames={CLIP15_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip16Fa" component={Clip16} defaultProps={{ showBit: true }} durationInFrames={CLIP16_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip17Fa" component={Clip17} defaultProps={{ showBit: true }} durationInFrames={CLIP17_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip18Fa" component={Clip18} defaultProps={{ showBit: true }} durationInFrames={CLIP18_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip19Fa" component={Clip19} defaultProps={{ showBit: true }} durationInFrames={CLIP19_FRAMES} fps={30} width={1080} height={1080} />
    <Composition id="Clip20Fa" component={Clip20} defaultProps={{ showBit: true }} durationInFrames={CLIP20_FRAMES} fps={30} width={1080} height={1080} />
  </>
);
