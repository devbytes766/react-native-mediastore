# react-native-mediastore

A high-performance React Native library for interacting with the Android MediaStore API. Manage, query, and delete photos, videos, and audio files with full support for Scoped Storage, Scoped Permissions, and Nitro Modules for lightning-fast native communication.

## Features

- 📸 **Query Media Files** - Search and filter images, videos, audio, and files
- 🔍 **Comprehensive Metadata** - Access detailed media information including EXIF data
- 🚀 **High Performance** - Built with Nitro Modules for optimal native performance
- 🔒 **Scoped Storage Support** - Full Android 10+ scoped storage compatibility
- 🎯 **Type Safe** - Full TypeScript support with comprehensive type definitions
- 📱 **Modern Permissions** - Android 13+ granular permission handling

## Installation

```sh
npm install react-native-mediastore react-native-nitro-modules
```

> `react-native-nitro-modules` is required as this library relies on [Nitro Modules](https://nitro.margelo.com/).

### Android Setup

Add the required permissions to your `AndroidManifest.xml`:

```xml
<!-- For Android 13+ -->
<uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />
<uses-permission android:name="android.permission.READ_MEDIA_VIDEO" />
<uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />

<!-- For Android 12 and below -->
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />
```

## Usage

```tsx
import { Mediastore } from 'react-native-mediastore';

// Query images
const images = await Mediastore.queryImages({
  limit: 50,
  sortOrder: 'DATE_ADDED DESC'
});

// Query audio files
const audioFiles = await Mediastore.queryAudio({
  selection: 'ARTIST = ?',
  selectionArgs: ['Artist Name']
});

// Get file metadata
const metadata = await Mediastore.getImageMetadata(imageId);
```


## Contributing

- [Development workflow](CONTRIBUTING.md#development-workflow)
- [Sending a pull request](CONTRIBUTING.md#sending-a-pull-request)
- [Code of conduct](CODE_OF_CONDUCT.md)

## License

MIT

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
