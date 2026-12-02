export const BRAND = {
  name: 'Notch Quran',
  logoPath: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_21662d4e.jpeg`,
  version: '1.0',
  dmgFilename: 'Notch-Quran.dmg',
  downloadUrl: 'https://github.com/hamdan-fareed/notch-quran',
  minMacOS: 'macOS 14 or later',
  contactEmail: 'hamdanfareedibniqbal@gmail.com',
  updatedDate: 'December 2026',
} as const;

export const CUSTOM_RECITERS_VIDEO = {
  title: 'Add Your Custom Reciters',
  subtitle:
    'Import any local MP3 or M4A recitation and Notch Quran aligns every verse offline.',
  youtubeUrl: 'https://youtu.be/jbDA12ctJSE',
} as const;

export interface DocumentSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  title: string;
  updated: string;
  sections: DocumentSection[];
}

export const PRIVACY_DOCUMENT: LegalDocument = {
  title: 'Privacy Policy',
  updated: `Last updated ${BRAND.updatedDate}`,
  sections: [
    {
      heading: 'The short version',
      paragraphs: [
        'Notch Quran has no accounts, no sign-in, no analytics, no advertising, no crash reporting, and no tracking of any kind. Your choices in the app stay on your Mac. We never learn what you listen to or how you use it.',
      ],
    },
    {
      heading: '100% offline by design',
      paragraphs: [
        'Notch Quran makes no network requests at runtime. The complete Hilali & Khan English translation, chapter index, Abu Bakr al-Shatri recitations for all 114 surahs, millisecond ayah timestamps, and the bundled custom audio alignment engine all live inside the app on your Mac.',
      ],
    },
    {
      heading: 'What stays on your Mac',
      paragraphs: [
        'Notch Quran saves a small set of preferences locally on your Mac: the surah and verse you were last on, your chosen reciter, your global keyboard shortcut, whether subtle interface sounds are enabled, whether it opens at login, and your preferred expanded window size. None of this ever leaves your computer.',
        'If you import your own MP3 or M4A recitations, the aligned audio and generated timestamps are saved locally inside your user Library folder under Application Support.',
      ],
    },
    {
      heading: 'This website',
      paragraphs: [
        'This website runs no analytics, sets no first-party cookies, and contains no advertising. Playing the embedded walkthrough video streams directly through YouTube’s privacy-enhanced player.',
      ],
    },
    {
      heading: 'Children',
      paragraphs: [
        'Notch Quran is suitable for all ages. Because it has no accounts and collects no personal information, it collects none from children either.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: [
        `If you have any questions about privacy, write to ${BRAND.contactEmail}.`,
      ],
    },
  ],
};

export const TERMS_DOCUMENT: LegalDocument = {
  title: 'Terms',
  updated: `Last updated ${BRAND.updatedDate}`,
  sections: [
    {
      heading: 'Using Notch Quran',
      paragraphs: [
        'Notch Quran is a free, offline Mac application for listening to the Quran and reading its English translation from the top of your screen. Downloading, installing, or using Notch Quran means you accept these terms.',
        'You are welcome to use Notch Quran on any Mac you own for personal, non-commercial use. Please do not resell the app or misrepresent it as your own.',
      ],
    },
    {
      heading: 'The Quran and its translation',
      paragraphs: [
        'Notch Quran displays the English translation by Dr. Muhammad Taqi-ud-Din al-Hilali & Dr. Muhammad Muhsin Khan and includes recitations by Abu Bakr al-Shatri.',
        'A translation conveys the meaning of the Quran; it is not the Quran itself. Notch Quran is a way to listen and read along while you work. It is not a religious ruling or a substitute for a qualified scholar, and where precision matters, verify against a printed Mushaf.',
      ],
    },
    {
      heading: 'No warranty',
      paragraphs: [
        'Notch Quran is provided as it is, without warranty of any kind. To the extent permitted by law, we are not liable for any indirect or consequential loss or loss of data arising from using the app.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: [
        `If you notice an error in any verse text or recitation alignment, please let us know at ${BRAND.contactEmail}.`,
      ],
    },
  ],
};

export const SUPPORT_DOCUMENT: LegalDocument = {
  title: 'Support',
  updated: `Last updated ${BRAND.updatedDate}`,
  sections: [
    {
      heading: 'Installing Notch Quran',
      paragraphs: [
        'Notch Quran requires macOS 14 Sonoma or later. Detailed installation instructions will be added here soon.',
      ],
    },
    {
      heading: 'Opening and closing the notch',
      paragraphs: [
        'Notch Quran lives quietly at the top of your screen under the camera notch (or as a small centered pill on external displays). Hover over it to open the reader, and move your pointer away to close it.',
        'You can also press Option + Q (customizable in Settings) to keep the player open while you move your cursor freely. Press Option + Q again or press Esc to close it.',
      ],
    },
    {
      heading: 'Expanding into a full window',
      paragraphs: [
        'Click the expand icon in the top corner of the notch to open the same clean reader in a standard resizable Mac window. Closing the window keeps your recitation playing seamlessly in the notch.',
      ],
    },
    {
      heading: 'Adding your own reciters',
      paragraphs: [
        'Open Settings › Reciters & Custom Audio to drop local MP3 or M4A files, a numbered surah folder, or a pre-aligned ZIP reciter pack. Notch Quran aligns verses automatically offline on your Mac—no extra software required.',
      ],
    },
    {
      heading: 'Quitting and opening at login',
      paragraphs: [
        'Open the player, click Settings in the top right, and choose Quit Notch Quran. Launch at Login and subtle UI click sounds can be toggled in the same place.',
      ],
    },
    {
      heading: 'Removing Notch Quran',
      paragraphs: [
        'Quit Notch Quran, then drag it from Applications to the Trash. To remove saved preferences and custom reciters as well, delete the Notch Quran folder inside ~/Library/Application Support.',
      ],
    },
    {
      heading: 'Getting help',
      paragraphs: [
        `Write to ${BRAND.contactEmail} with your version of macOS and what happened.`,
      ],
    },
  ],
};
