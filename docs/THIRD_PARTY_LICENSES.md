# Lizenzen von Drittanbietern

Erzeugt mit `node scripts/licenses.mjs` am 2026-12-04 (V07.5, D-77). Nicht von Hand ändern, sondern neu erzeugen.

Die App enthält nur diese fremden Teile. Bilder, Texte, Icons und Sigillen sind eigene Werke oder stehen mit ihrer Herkunft in `docs/ASSET_LICENSES.md`. Werkzeuge, die nur beim Bauen und Testen laufen (Vite, TypeScript, Vitest, Playwright und andere), landen nicht in der App und stehen hier nicht.

## Web-Teil (im Bundle und in der Android-App)

| Paket | Version | Lizenz | Quelle |
|---|---|---|---|
| @capacitor/android | 8.6.3 | MIT | https://github.com/ionic-team/capacitor |
| @capacitor/app | 8.1.2 | MIT | https://github.com/ionic-team/capacitor-plugins |
| @capacitor/core | 8.6.3 | MIT | https://github.com/ionic-team/capacitor |
| @capacitor/filesystem | 8.1.5 | MIT | https://github.com/ionic-team/capacitor-filesystem |
| @capacitor/haptics | 8.0.2 | MIT | https://github.com/ionic-team/capacitor-haptics |
| @capacitor/local-notifications | 8.3.1 | MIT | https://github.com/ionic-team/capacitor-local-notifications |
| @capacitor/share | 8.0.3 | MIT | https://github.com/ionic-team/capacitor-plugins |
| @capacitor/synapse | 1.0.4 | ISC |  |
| @fontsource-variable/cormorant-garamond | 5.3.0 | OFL-1.1 | https://github.com/fontsource/font-files |
| @fontsource-variable/manrope | 5.3.0 | OFL-1.1 | https://github.com/fontsource/font-files |
| react | 19.3.1 | MIT | https://github.com/react/react |
| react-dom | 19.3.1 | MIT | https://github.com/react/react |
| scheduler | 0.28.0 | MIT | https://github.com/react/react |
| tslib | 2.9.1 | 0BSD | https://github.com/Microsoft/tslib |

## Android-Bibliotheken (Release-Build, `releaseRuntimeClasspath`)

Lizenzangaben aus der POM-Datei jeder Bibliothek im lokalen Gradle-Cache. Fehlt die POM dort, steht die Lizenz der Gruppe da (AndroidX, Kotlin und die übrigen hier genannten Gruppen veröffentlichen alles unter Apache 2.0).

| Bibliothek | Version | Lizenz | Herkunft der Angabe |
|---|---|---|---|
| androidx.activity:activity | 1.11.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.activity:activity-ktx | 1.11.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.annotation:annotation | 1.8.1 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.annotation:annotation-experimental | 1.4.1 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.annotation:annotation-jvm | 1.8.1 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.appcompat:appcompat | 1.7.1 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.appcompat:appcompat-resources | 1.7.1 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.arch.core:core-common | 2.2.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.arch.core:core-runtime | 2.2.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.collection:collection | 1.4.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.collection:collection-jvm | 1.4.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.concurrent:concurrent-futures | 1.1.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.coordinatorlayout:coordinatorlayout | 1.3.0 | The Apache Software License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0.txt) | POM |
| androidx.core:core | 1.17.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.core:core-ktx | 1.17.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.core:core-splashscreen | 1.2.0 | The Apache Software License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0.txt) | POM |
| androidx.core:core-viewtree | 1.0.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.cursoradapter:cursoradapter | 1.0.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.customview:customview | 1.0.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.drawerlayout:drawerlayout | 1.0.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.emoji2:emoji2 | 1.3.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.emoji2:emoji2-views-helper | 1.3.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.fragment:fragment | 1.8.9 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.interpolator:interpolator | 1.0.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.lifecycle:lifecycle-common | 2.6.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.lifecycle:lifecycle-livedata | 2.6.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.lifecycle:lifecycle-livedata-core | 2.6.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.lifecycle:lifecycle-process | 2.6.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.lifecycle:lifecycle-runtime | 2.6.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.lifecycle:lifecycle-runtime-ktx | 2.6.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.lifecycle:lifecycle-viewmodel | 2.6.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.lifecycle:lifecycle-viewmodel-ktx | 2.6.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.lifecycle:lifecycle-viewmodel-savedstate | 2.6.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.loader:loader | 1.0.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.profileinstaller:profileinstaller | 1.4.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.resourceinspection:resourceinspection-annotation | 1.0.1 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.savedstate:savedstate | 1.2.1 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.savedstate:savedstate-ktx | 1.2.1 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.startup:startup-runtime | 1.1.1 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.tracing:tracing | 1.2.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.vectordrawable:vectordrawable | 1.1.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.vectordrawable:vectordrawable-animated | 1.1.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.versionedparcelable:versionedparcelable | 1.1.1 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.viewpager:viewpager | 1.0.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| androidx.webkit:webkit | 1.14.0 | The Apache Software License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0.txt) | POM |
| com.android.billingclient:billing | 8.3.0 | Android Software Development Kit License (https://developer.android.com/studio/terms.html) | POM nicht im Cache, Lizenz der Gruppe |
| com.google.android.datatransport:transport-api | 3.0.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| com.google.android.datatransport:transport-backend-cct | 3.1.8 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| com.google.android.datatransport:transport-runtime | 3.1.8 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| com.google.android.gms:play-services-base | 18.5.0 | Android Software Development Kit License (https://developer.android.com/studio/terms.html) | POM nicht im Cache, Lizenz der Gruppe |
| com.google.android.gms:play-services-basement | 18.9.0 | Android Software Development Kit License (https://developer.android.com/studio/terms.html) | POM nicht im Cache, Lizenz der Gruppe |
| com.google.android.gms:play-services-location | 19.0.0 | Android Software Development Kit License (https://developer.android.com/studio/terms.html) | POM nicht im Cache, Lizenz der Gruppe |
| com.google.android.gms:play-services-places-placereport | 17.0.0 | Android Software Development Kit License (https://developer.android.com/studio/terms.html) | POM nicht im Cache, Lizenz der Gruppe |
| com.google.android.gms:play-services-tasks | 18.2.0 | Android Software Development Kit License (https://developer.android.com/studio/terms.html) | POM nicht im Cache, Lizenz der Gruppe |
| com.google.android.play:core-common | 2.0.4 | Play Core Software Development Kit Terms of Service (https://developer.android.com/guide/playcore/license) | POM nicht im Cache, Lizenz der Gruppe |
| com.google.android.play:review | 2.0.2 | Play Core Software Development Kit Terms of Service (https://developer.android.com/guide/playcore/license) | POM nicht im Cache, Lizenz der Gruppe |
| com.google.firebase:firebase-encoders | 17.0.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| com.google.firebase:firebase-encoders-json | 18.0.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| com.google.firebase:firebase-encoders-proto | 16.0.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| com.google.guava:listenablefuture | 1.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| io.ionic.libs:ionfilesystem-android | 1.1.1 | MIT License, Copyright (c) 2025 Ionic (https://github.com/ionic-team/ion-android-filesystem/blob/main/LICENSE) | Lizenzdatei geprüft |
| javax.inject:javax.inject | 1 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| org.apache.cordova:framework | 14.0.1 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM |
| org.jetbrains:annotations | 23.0.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| org.jetbrains.kotlin:kotlin-stdlib | 2.2.20 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| org.jetbrains.kotlinx:kotlinx-coroutines-android | 1.10.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| org.jetbrains.kotlinx:kotlinx-coroutines-bom | 1.10.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| org.jetbrains.kotlinx:kotlinx-coroutines-core | 1.10.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| org.jetbrains.kotlinx:kotlinx-coroutines-core-jvm | 1.10.2 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |
| org.jspecify:jspecify | 1.0.0 | Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0.txt) | POM nicht im Cache, Lizenz der Gruppe |

## Lizenztexte der Web-Pakete

Wortgleich aus dem jeweiligen Paket.

### @capacitor/android 8.6.3

```text
MIT License

Copyright (c) 2017-present Drifty Co.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### @capacitor/app 8.1.2

```text
Copyright 2020-present Ionic
https://ionic.io

MIT License

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

### @capacitor/core 8.6.3

```text
MIT License

Copyright (c) 2017-present Drifty Co.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### @capacitor/filesystem 8.1.5

```text
MIT License

Copyright (c) 2025 Ionic

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### @capacitor/haptics 8.0.2

```text
Copyright 2020-present Ionic
https://ionic.io

MIT License

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

### @capacitor/local-notifications 8.3.1

```text
Copyright 2020-present Ionic
https://ionic.io

MIT License

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

### @capacitor/share 8.0.3

```text
Copyright 2020-present Ionic
https://ionic.io

MIT License

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

### @capacitor/synapse 1.0.4

```text
MIT License

Copyright (c) 2025 Ionic

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### @fontsource-variable/cormorant-garamond 5.3.0

```text
Copyright 2015 The Cormorant Project Authors (github.com/CatharsisFonts/Cormorant) CormorantGaramond-Italic[wght].ttf: Copyright 2015 The Cormorant Project Authors (github.com/CatharsisFonts/Cormorant)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```

### @fontsource-variable/manrope 5.3.0

```text
Copyright 2019 The Manrope Project Authors (https://github.com/sharanda/manrope)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```

### react 19.3.1

```text
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### react-dom 19.3.1

```text
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### scheduler 0.28.0

```text
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### tslib 2.9.1

```text
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
```
