export interface DemoVerse {
  number: number;
  text: string;
  durationSec: number;
}

export interface DemoSurah {
  number: number;
  name: string;
  totalVerses: number;
  reciter: string;
  verses: DemoVerse[];
}

/**
 * Complete Surah Al-Fatihah (Hilali & Khan English translation) for the
 * interactive Notch Quran demonstration.
 */
export const DEMO_SURAH: DemoSurah = {
  number: 1,
  name: 'Al-Fatihah',
  totalVerses: 7,
  reciter: 'Abu Bakr al-Shatri',
  verses: [
    {
      number: 1,
      durationSec: 6,
      text: 'In the Name of Allâh, the Most Gracious, the Most Merciful.',
    },
    {
      number: 2,
      durationSec: 6,
      text: 'All the praises and thanks be to Allâh, the Lord of the ‘Âlamîn (mankind, jinn and all that exists).',
    },
    {
      number: 3,
      durationSec: 5,
      text: 'The Most Gracious, the Most Merciful.',
    },
    {
      number: 4,
      durationSec: 6,
      text: 'The Only Owner (and the Only Ruling Judge) of the Day of Recompense (i.e. the Day of Resurrection).',
    },
    {
      number: 5,
      durationSec: 7,
      text: 'You (Alone) we worship, and You (Alone) we ask for help (for each and everything).',
    },
    {
      number: 6,
      durationSec: 5,
      text: 'Guide us to the Straight Way.',
    },
    {
      number: 7,
      durationSec: 12,
      text: 'The Way of those on whom You have bestowed Your Grace, not (the way) of those who earned Your Anger, nor of those who went astray.',
    },
  ],
};
