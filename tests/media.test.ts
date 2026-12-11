import { describe, expect, it } from 'vitest';
import { assetUrl, contactLinks, thumbnailUrl } from '../src/utils/media';
import { projects } from '../src/data/projects';
describe('deployment assets and content', () => {
  it('labels the YouTube destination for its brand icon', () => { expect(contactLinks({ youtube: 'https://www.youtube.com/@sunnytimesproduction' })).toEqual([{ label: 'YouTube', href: 'https://www.youtube.com/@sunnytimesproduction' }]); });
  it('resolves public media inside a repository base path', () => { expect(assetUrl('/videos/hero.mp4', '/portfolio/')).toBe('/portfolio/videos/hero.mp4'); expect(assetUrl('', '/portfolio/')).toBeUndefined(); });
  it('uses all thumbnail qualities in order', () => { expect([0, 1, 2].map(n => thumbnailUrl('abc', n))).toEqual(['maxresdefault','sddefault','hqdefault'].map(q => `https://i.ytimg.com/vi/abc/${q}.jpg`)); });
  it('preserves the supplied video IDs and unique destinations', () => { expect(projects.map(p => p.youtubeId)).toEqual(['FFSsz4vSMuU','JDWMIP7gzAY','rpJR38OFyVQ','EizJf8FBCWI','X92SNeUq9m8','pK1RpOS3cg4','ZPTDpISDEV4','oKh6DwXmHRo','Y-AGEA3J7Ow','GB_sWisM0Wg','YW_DMs3VIGY','1vS2sZEkZvo']); expect(new Set(projects.map(p => p.youtubeUrl)).size).toBe(12); });
  it('omits invalid or empty contacts and rejects unsafe URLs', () => { expect(contactLinks({ email: '', phone: '-------', whatsapp: '', instagram: 'javascript:alert(1)' })).toEqual([]); expect(contactLinks({ email: 'hello@example.com', phone: '+911234567890', whatsapp: '+911234567890' })).toHaveLength(3); });
});
