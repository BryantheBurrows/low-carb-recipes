import { describe, expect, it } from 'vitest';
import { keywords, pickVideo } from './videoMatch.js';

describe('keywords', () => {
  it('drops filler words, punctuation and short words', () => {
    expect(keywords('Easy Shrimp and Asparagus Foil Packs!')).toEqual(['shrimp', 'asparagus', 'foil', 'packs']);
    expect(keywords('How To Make Keto Pancakes #shorts')).toEqual(['pancakes']);
  });
});

describe('pickVideo', () => {
  const title = 'Shrimp and Asparagus Foil Packs with Garlic Lemon Butter Sauce';
  const videos = [
    { title: 'QUICK & EASY LINGUINE PASTA RECIPE WITH SHRIMP AND ASPARAGUS', youTubeId: 'bG_hWOR44TM', views: 50_000 },
    { title: 'Baked Shrimp and Asparagus #shorts', youTubeId: 'tlAXzNO0Nkw', views: 2_164 },
    { title: 'Chocolate Cake', youTubeId: 'aaaaaaaaaaa', views: 1_000_000 },
  ];

  it('prefers the most on-topic title over the most viewed', () => {
    expect(pickVideo(title, videos)?.youTubeId).toBe('tlAXzNO0Nkw');
  });
  it('returns nothing when no video shares two key words', () => {
    expect(pickVideo(title, [videos[2]!])).toBeUndefined();
    expect(pickVideo(title, [{ title: 'Garlic bread', youTubeId: 'bbbbbbbbbbb' }])).toBeUndefined();
  });
  it('ignores malformed YouTube ids', () => {
    expect(pickVideo(title, [{ title: 'Baked shrimp asparagus', youTubeId: 'not-an-id' }])).toBeUndefined();
  });
  it('needs only one match for one-word recipe titles', () => {
    expect(pickVideo('Guacamole', [{ title: 'Best Guacamole Ever', youTubeId: 'ccccccccccc' }])?.youTubeId).toBe('ccccccccccc');
  });
});
