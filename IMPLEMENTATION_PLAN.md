# MediaStore React Native Library - Implementation Plan

## Overview
This document outlines the implementation plan for building a comprehensive React Native library for Android MediaStore API using Nitro Modules. The library will provide access to media files (images, videos, audio, downloads) with full querying, reading, and manipulation capabilities.

## Architecture

### Technology Stack
- **React Native**: Cross-platform framework
- **Nitro Modules**: For native module communication (Kotlin/Swift)
- **Android MediaStore API**: Core Android media access API
- **TypeScript**: Type safety and interface definitions

### Module Structure
```
react-native-mediastore/
├── src/
│   ├── index.tsx                    # Main entry point
│   ├── Mediastore.nitro.ts          # TypeScript interface definitions
│   └── types.ts                     # Shared TypeScript types
├── android/
│   └── src/main/java/.../mediastore/
│       └── Mediastore.kt            # Kotlin implementation
└── ios/
    └── Mediastore.swift             # Swift implementation (future)
```

## API Design

### Core Features

#### 1. **Media Collections**
- Images (`MediaStore.Images`)
- Audio (`MediaStore.Audio`)
- Video (`MediaStore.Video`)
- Downloads (`MediaStore.Downloads`)
- Files (`MediaStore.Files`)

#### 2. **Query Operations**
- Query media files with filters
- Sort and pagination
- Projection (select specific columns)
- Batch queries

#### 3. **File Operations**
- Read file contents
- Get file metadata
- Open file descriptors
- Get file URIs

#### 4. **Media Management** (Advanced)
- Delete media files
- Update media metadata
- Create new media entries
- Move files

## Implementation Phases

### Phase 1: Foundation & Setup
**Goal**: Set up core infrastructure and basic types

**Tasks**:
1. ✅ Define TypeScript interfaces in `Mediastore.nitro.ts`
2. ✅ Create shared type definitions (`types.ts`)
3. ✅ Set up Android permissions in `AndroidManifest.xml`
4. ✅ Create Kotlin base class structure
5. ✅ Implement basic connection test method

**Deliverables**:
- Working Nitro module connection
- Type definitions for all media types
- Android manifest with required permissions

---

### Phase 2: Query Operations
**Goal**: Implement comprehensive query capabilities

**Tasks**:
1. Implement `query()` method with filters
2. Support different media collections (Images, Audio, Video, Files)
3. Implement sorting and ordering
4. Add pagination support
5. Handle projection (column selection)
6. Return typed results

**API Methods**:
```typescript
queryImages(options: QueryOptions): Promise<ImageMedia[]>
queryAudio(options: QueryOptions): Promise<AudioMedia[]>
queryVideo(options: QueryOptions): Promise<VideoMedia[]>
queryDownloads(options: QueryOptions): Promise<DownloadMedia[]>
queryFiles(options: QueryOptions): Promise<FileMedia[]>
```

**Types**:
- `QueryOptions`: filters, sort, limit, offset, projection
- Media type interfaces (ImageMedia, AudioMedia, etc.)

---

### Phase 3: File Access & Reading
**Goal**: Enable reading file contents and metadata

**Tasks**:
1. Implement `getUri()` - Get content URI for media
2. Implement `openFile()` - Open file descriptor
3. Implement `readFile()` - Read file as byte array/base64
4. Implement `getFileInfo()` - Get detailed file metadata
5. Handle file streaming for large files

**API Methods**:
```typescript
getUri(id: string, mediaType: MediaType): Promise<string>
openFile(uri: string): Promise<FileDescriptor>
readFile(uri: string, encoding?: 'base64' | 'binary'): Promise<string>
getFileInfo(uri: string): Promise<FileInfo>
```

---

### Phase 4: Media Metadata
**Goal**: Provide detailed metadata access

**Tasks**:
1. Extract EXIF data for images
2. Get audio metadata (duration, artist, album, etc.)
3. Get video metadata (duration, resolution, etc.)
4. Get file system metadata (size, date, path)

**API Methods**:
```typescript
getImageMetadata(id: string): Promise<ImageMetadata>
getAudioMetadata(id: string): Promise<AudioMetadata>
getVideoMetadata(id: string): Promise<VideoMetadata>
getThumbnail(uri: string, width?: number, height?: number): Promise<string>
```

---

### Phase 5: Media Management (Optional/Advanced)
**Goal**: Enable media file manipulation

**Tasks**:
1. Delete media files
2. Update media metadata
3. Create media entries (for new files)
4. Move/copy files

**API Methods**:
```typescript
deleteMedia(uri: string): Promise<boolean>
updateMediaMetadata(uri: string, metadata: Partial<MediaMetadata>): Promise<boolean>
createMediaEntry(filePath: string, mediaType: MediaType): Promise<string>
```

**Note**: This phase requires careful permission handling and may have platform restrictions.

---

## TypeScript Interface Design

### Core Types

```typescript
// Media Types
type MediaType = 'image' | 'audio' | 'video' | 'file' | 'download';

// Query Options
interface QueryOptions {
  selection?: string;
  selectionArgs?: string[];
  sortOrder?: string;
  limit?: number;
  offset?: number;
  projection?: string[];
}

// Media Base Interface
interface BaseMedia {
  id: string;
  uri: string;
  displayName: string;
  dateAdded: number;
  dateModified: number;
  size: number;
  mimeType: string;
}

// Specific Media Types
interface ImageMedia extends BaseMedia {
  width: number;
  height: number;
  orientation?: number;
  bucketId?: string;
  bucketDisplayName?: string;
}

interface AudioMedia extends BaseMedia {
  duration: number;
  artist?: string;
  album?: string;
  track?: number;
  genre?: string;
}

interface VideoMedia extends BaseMedia {
  duration: number;
  width: number;
  height: number;
  resolution?: string;
}

// Metadata Types
interface ImageMetadata {
  width: number;
  height: number;
  orientation: number;
  exif?: Record<string, any>;
}

interface FileInfo {
  uri: string;
  size: number;
  mimeType: string;
  dateAdded: number;
  dateModified: number;
}
```

## Android Implementation Details

### Required Permissions
```xml
<!-- Read external storage (for Android 12 and below) -->
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />

<!-- Read media images (Android 13+) -->
<uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />

<!-- Read media video (Android 13+) -->
<uses-permission android:name="android.permission.READ_MEDIA_VIDEO" />

<!-- Read media audio (Android 13+) -->
<uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />

<!-- Write external storage (if implementing write operations) -->
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="29" />
```

### Kotlin Implementation Structure
```kotlin
class Mediastore : HybridMediastoreSpec() {
    // Query methods
    override fun queryImages(options: QueryOptions): List<ImageMedia>
    override fun queryAudio(options: QueryOptions): List<AudioMedia>
    override fun queryVideo(options: QueryOptions): List<VideoMedia>
    
    // File access
    override fun getUri(id: String, mediaType: String): String
    override fun readFile(uri: String, encoding: String): String
    
    // Metadata
    override fun getImageMetadata(id: String): ImageMetadata
    override fun getThumbnail(uri: String, width: Int, height: Int): String
    
    // Helper methods
    private fun queryMedia(uri: Uri, options: QueryOptions): Cursor
    private fun cursorToImageMedia(cursor: Cursor): ImageMedia
    // ... more helpers
}
```

## File Organization

### Recommended Structure

```
src/
├── index.tsx                    # Public API exports
├── Mediastore.nitro.ts          # Nitro interface definitions
├── types/
│   ├── index.ts                 # Re-export all types
│   ├── media.ts                 # Media type definitions
│   ├── query.ts                 # Query-related types
│   └── metadata.ts              # Metadata types
└── utils/
    └── uri.ts                   # URI utilities

android/src/main/java/.../mediastore/
├── Mediastore.kt                # Main implementation
├── MediaQuery.kt                # Query helper class
├── MediaMetadata.kt             # Metadata extraction
├── MediaUri.kt                  # URI handling
└── Permissions.kt               # Permission checking

ios/
└── Mediastore.swift             # iOS implementation (future)
```

## Development Workflow

1. **Define Interface**: Update `Mediastore.nitro.ts` with new method signatures
2. **Run Nitrogen**: Generate boilerplate with `yarn nitrogen`
3. **Implement Kotlin**: Fill in the Kotlin implementation
4. **Update TypeScript**: Create/update type definitions and public API
5. **Test**: Test in example app
6. **Document**: Update README with usage examples

## Testing Strategy

### Unit Tests
- TypeScript type checking
- Mock native implementations

### Integration Tests
- Test in example app
- Test with real device media
- Test permission scenarios
- Test edge cases (empty results, invalid URIs, etc.)

## Future iOS Implementation

When implementing iOS:
1. Use `PHPhotoLibrary` for photos
2. Use `MPMediaLibrary` for audio
3. Use `AVFoundation` for video metadata
4. Map iOS APIs to match Android interface

## Success Criteria

✅ Library can query all media types
✅ File reading works for all media types
✅ Metadata extraction works correctly
✅ Proper error handling and type safety
✅ Works on Android 10+ (with scoped storage)
✅ Works on Android 13+ (with granular permissions)
✅ Well-documented with examples
✅ Published to npm

## Next Steps

1. Start with Phase 1 (Foundation)
2. Implement Phase 2 (Query Operations) - Core functionality
3. Add Phase 3 (File Access) - Essential for most use cases
4. Enhance with Phase 4 (Metadata) - Useful for media apps
5. Consider Phase 5 (Management) - Advanced use cases

---

**Priority Order**:
1. Phase 1: Foundation ✅ (Current)
2. Phase 2: Query Operations (High Priority)
3. Phase 3: File Access (High Priority)
4. Phase 4: Metadata (Medium Priority)
5. Phase 5: Management (Low Priority - Optional)

