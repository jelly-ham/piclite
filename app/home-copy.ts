import type { Locale } from "./i18n";
import type { RootSeoCopy } from "./seo";

// Homepage copy written separately for each language. Limits quoted here (50–2000 KB target size,
// 40% minimum quality, unchanged dimensions, no EXIF) come from ImageConverter.tsx; keep them in step.
export const LOCALIZED_HOME_COPY = {
  de: {
    kicker: "Bildwerkzeuge im Browser",
    title: "Bilder online umwandeln und komprimieren – ohne Upload",
    intro:
      "Mit PicLite wandelst du Bilder direkt im Browser um: HEIC in JPG, PNG in JPG, WebP in JPG, JPG in PNG, Bilder in PDF und PDF-Seiten in JPG. Du kannst Fotos auch auf eine Zielgröße komprimieren. Kostenlos, ohne Konto, und deine Dateien werden nicht hochgeladen.",
    featuresTitle: "Was du mit PicLite erledigen kannst",
    features: [
      {
        title: "iPhone-Fotos: HEIC in JPG",
        body: "Lässt sich ein HEIC-Foto unter Windows nicht öffnen oder in einem Formular nicht auswählen? Wandle es in JPG um, das praktisch jedes Programm lesen kann.",
      },
      {
        title: "JPG, PNG und WebP",
        body: "Wechsle zwischen den gängigen Bildformaten. AVIF- und BMP-Dateien kannst du ebenfalls öffnen und in einem dieser Formate speichern.",
      },
      {
        title: "Fotos unter eine Größengrenze bringen",
        body: "Bewerbungsportale und E-Mail-Postfächer begrenzen oft die Dateigröße. Stelle für JPG oder WebP einen Zielwert zwischen 50 und 2000 KB ein, PicLite passt die Qualität an.",
      },
      {
        title: "Bilder und PDF",
        body: "Fasse abfotografierte Belege oder Unterlagen zu einem PDF zusammen, oder speichere jede Seite eines PDFs als eigenes Bild.",
      },
      {
        title: "Viele Dateien auf einmal",
        body: "Füge mehrere Bilder hinzu, wandle sie in einem Durchgang um und lade die Ergebnisse gesammelt als ZIP herunter.",
      },
      {
        title: "Ohne Konto, auch als App",
        body: "Es gibt keine Anmeldung. Du kannst PicLite als App installieren; Funktionen, die du schon einmal online genutzt hast, stehen danach auch offline bereit.",
      },
    ],
    howTitle: "Bilder umwandeln in drei Schritten",
    steps: [
      { title: "Dateien hinzufügen", body: "Ziehe Bilder oder ein PDF in das Feld, wähle Dateien vom Gerät aus oder füge ein Bild aus der Zwischenablage ein." },
      { title: "Format und Größe festlegen", body: "Wähle JPG, PNG, WebP oder PDF. Bei JPG und WebP stellst du zusätzlich die gewünschte Dateigröße ein." },
      { title: "Ergebnis speichern", body: "Starte die Umwandlung und lade die Dateien einzeln oder als ZIP herunter. Deine Originale bleiben unverändert." },
    ],
    privacyTitle: "Warum deine Bilder privat bleiben",
    privacy:
      "Viele Online-Konverter schicken deine Fotos zuerst an einen Server. PicLite öffnet und verarbeitet sie im Browser auf deinem Gerät, deshalb gibt es keine Kopie, die jemand löschen müsste. Schließt du den Tab, sind die Arbeitsdateien aus der Seite verschwunden.",
    faqTitle: "Häufige Fragen zum Umwandeln von Bildern",
    faq: [
      { question: "Ist PicLite ein Online-Bildkonverter?", answer: "Ja. PicLite läuft als Online-Bildkonverter im Browser. Du kannst JPG, PNG, WebP und HEIC umwandeln, ohne die Datei an einen Server zu senden." },
      { question: "Kann ich HEIC ohne Upload in JPG umwandeln?", answer: "Ja. Wähle ein HEIC- oder HEIF-Foto, lasse JPG als Ausgabeformat eingestellt und starte die Umwandlung. Das Originalfoto wird nicht hochgeladen." },
      { question: "Wie bekomme ich ein Foto unter 1 MB?", answer: "Wähle JPG oder WebP und stelle die Ziel-Dateigröße auf 1000 KB oder weniger. PicLite senkt nur die Qualität, höchstens bis 40 %, und lässt die Abmessungen gleich. Ein sehr großes Foto kann deshalb über dem Zielwert bleiben." },
      { question: "Warum hat mein PNG als JPG einen weißen Hintergrund?", answer: "JPG kennt keine Transparenz, deshalb füllt PicLite durchsichtige Bereiche weiß. Speichere Logos und freigestellte Motive als PNG oder WebP, wenn der Hintergrund transparent bleiben soll." },
      { question: "Wandelt PicLite PDF in JPG und Bilder in PDF um?", answer: "Ja. PDF-Seiten werden als einzelne Bilder ausgegeben, und mehrere Bilder lassen sich zu einem mehrseitigen PDF zusammenfügen. Passwortgeschützte PDFs kann PicLite nicht öffnen." },
      { question: "Bleiben Standort und Kameradaten im Foto erhalten?", answer: "Nein. PicLite erstellt eine neue Bilddatei und übernimmt keine EXIF- oder GPS-Daten. Bewahre das Original auf, wenn du Aufnahmedatum oder Standort später brauchst." },
      { question: "Ist PicLite Open Source?", answer: "Ja. Der Code steht unter der MIT-Lizenz auf GitHub. Du kannst ihn lesen, selbst ausführen oder hosten und so prüfen, wie Dateien verarbeitet werden." },
    ],
    toolsTitle: "Alle Werkzeuge im Überblick",
    openTool: "Öffnen",
    keywords: ["bilder umwandeln", "bilder online umwandeln", "bilder komprimieren", "heic in jpg umwandeln", "bild in pdf umwandeln", "pdf in jpg umwandeln", "bilder umwandeln ohne upload"],
  },
  fr: {
    kicker: "Outils d’image dans le navigateur",
    title: "Convertir et compresser des images en ligne, sans les envoyer",
    intro:
      "PicLite convertit vos images directement dans le navigateur : HEIC en JPG, PNG en JPG, WebP en JPG, JPG en PNG, images en PDF et pages PDF en JPG. Vous pouvez aussi alléger une photo jusqu’à une taille choisie. C’est gratuit, sans compte, et vos fichiers ne sont pas envoyés sur un serveur.",
    featuresTitle: "Ce que vous pouvez faire avec PicLite",
    features: [
      {
        title: "Photos d’iPhone : HEIC en JPG",
        body: "Une photo HEIC ne s’ouvre pas sous Windows ou un site la refuse ? Convertissez-la en JPG, un format lu par presque tous les logiciels.",
      },
      {
        title: "JPG, PNG et WebP",
        body: "Passez d’un format courant à l’autre. Les fichiers AVIF et BMP s’ouvrent aussi et peuvent être enregistrés dans l’un de ces formats.",
      },
      {
        title: "Respecter une limite de poids",
        body: "Démarches en ligne, dossier de location, pièce jointe : le poids des fichiers est souvent limité. Pour le JPG et le WebP, fixez une cible entre 50 et 2000 Ko et PicLite ajuste la qualité.",
      },
      {
        title: "Images et PDF",
        body: "Rassemblez des justificatifs photographiés dans un seul PDF, ou enregistrez chaque page d’un PDF sous forme d’image.",
      },
      {
        title: "Plusieurs fichiers à la fois",
        body: "Ajoutez un lot d’images, convertissez-les en une seule fois, puis téléchargez les résultats dans une archive ZIP.",
      },
      {
        title: "Sans compte, et installable",
        body: "Aucune inscription n’est demandée. Vous pouvez installer PicLite comme une application ; les fonctions déjà utilisées en ligne restent ensuite disponibles hors connexion.",
      },
    ],
    howTitle: "Comment convertir une image en trois étapes",
    steps: [
      { title: "Ajoutez vos fichiers", body: "Déposez des images ou un PDF, choisissez des fichiers sur votre appareil ou collez une image depuis le presse-papiers." },
      { title: "Choisissez le format et le poids", body: "Sélectionnez JPG, PNG, WebP ou PDF. Pour le JPG et le WebP, réglez aussi la taille de fichier souhaitée." },
      { title: "Enregistrez le résultat", body: "Lancez la conversion, puis téléchargez les fichiers un par un ou dans un ZIP. Vos originaux ne sont pas modifiés." },
    ],
    privacyTitle: "Pourquoi vos images restent privées",
    privacy:
      "Beaucoup de convertisseurs en ligne envoient d’abord vos photos sur un serveur. PicLite les ouvre et les traite dans le navigateur, sur votre appareil : il n’existe donc aucune copie distante à supprimer. Quand vous fermez l’onglet, les fichiers de travail disparaissent de la page.",
    faqTitle: "Questions fréquentes sur la conversion d’images",
    faq: [
      { question: "PicLite est-il un convertisseur d’images en ligne ?", answer: "Oui. PicLite fonctionne dans le navigateur : vous convertissez des fichiers JPG, PNG, WebP et HEIC sans les envoyer à un serveur." },
      { question: "Puis-je convertir un HEIC en JPG sans envoyer la photo ?", answer: "Oui. Sélectionnez une photo HEIC ou HEIF, gardez JPG comme format de sortie et lancez la conversion. La photo d’origine ne quitte pas votre appareil." },
      { question: "Comment réduire une photo à moins de 1 Mo ?", answer: "Choisissez JPG ou WebP et réglez la taille cible sur 1000 Ko ou moins. PicLite baisse uniquement la qualité, jusqu’à 40 % au minimum, sans changer les dimensions. Une très grande photo peut donc rester au-dessus de la cible." },
      { question: "Puis-je réunir plusieurs photos dans un seul PDF ?", answer: "Oui. Ajoutez vos images, choisissez PDF et PicLite crée un document avec une image par page. Le texte des photos n’est pas reconnu : le PDF contient des images." },
      { question: "PicLite convertit-il aussi un PDF en JPG ?", answer: "Oui. Chaque page du PDF devient une image que vous pouvez enregistrer en JPG, PNG ou WebP. Les PDF protégés par un mot de passe ne peuvent pas être ouverts." },
      { question: "Les données de localisation sont-elles conservées ?", answer: "Non. PicLite crée un nouveau fichier image et ne recopie ni les données EXIF ni la position GPS. Gardez l’original si vous avez besoin de la date ou du lieu de prise de vue." },
      { question: "PicLite est-il open source ?", answer: "Oui. Le code est publié sur GitHub sous licence MIT. Vous pouvez le lire, l’exécuter ou l’héberger vous-même pour vérifier le traitement des fichiers." },
    ],
    toolsTitle: "Tous les outils d’image et de PDF",
    openTool: "Ouvrir",
    keywords: ["convertir image en ligne", "convertir une image", "compresser image", "heic en jpg", "image en pdf", "pdf en jpg", "convertir image sans envoyer"],
  },
  ja: {
    kicker: "ブラウザで使える画像ツール",
    title: "画像の変換・圧縮をオンラインで。アップロード不要",
    intro:
      "PicLiteは、ブラウザの中だけで画像を変換・圧縮できる無料ツールです。HEICからJPG、PNGからJPG、WebPからJPG、JPGからPNG、画像からPDF、PDFからJPGへの変換に対応しています。会員登録は不要で、ファイルがサーバーに送信されることもありません。",
    featuresTitle: "PicLiteでできること",
    features: [
      {
        title: "iPhoneの写真をHEICからJPGへ",
        body: "Windowsで開けない、フォームに添付できないといったHEIC写真を、ほとんどの環境で開けるJPGに変換します。",
      },
      {
        title: "JPG・PNG・WebPの相互変換",
        body: "よく使う画像形式を相互に変換できます。AVIFとBMPの読み込みにも対応し、JPG、PNG、WebPとして保存できます。",
      },
      {
        title: "容量制限に合わせて圧縮",
        body: "応募フォームやメール添付の容量制限に合わせたいときは、JPGまたはWebPで50〜2000KBの目標サイズを指定してください。画質が自動で調整されます。",
      },
      {
        title: "画像とPDFの変換",
        body: "撮影した書類や領収書を1つのPDFにまとめたり、PDFの各ページを画像として保存したりできます。",
      },
      {
        title: "まとめて変換、ZIPで保存",
        body: "複数の画像を追加して一度に変換し、結果をまとめてZIPファイルでダウンロードできます。",
      },
      {
        title: "登録不要、アプリとしても使える",
        body: "アカウント登録はありません。ホーム画面やパソコンにインストールでき、オンラインで一度使った機能はオフラインでも利用できます。",
      },
    ],
    howTitle: "画像を変換する3つの手順",
    steps: [
      { title: "ファイルを追加", body: "画像やPDFをドラッグするか、端末から選択します。クリップボードの画像を貼り付けることもできます。" },
      { title: "形式とサイズを選ぶ", body: "JPG、PNG、WebP、PDFから出力形式を選びます。JPGとWebPでは目標ファイルサイズも指定できます。" },
      { title: "結果を保存", body: "変換後のファイルを1つずつ、またはZIPでまとめてダウンロードします。元のファイルは変更されません。" },
    ],
    privacyTitle: "写真を外部に送らない仕組み",
    privacy:
      "オンライン変換サービスの多くは、写真をいったんサーバーに送信します。PicLiteはお使いの端末のブラウザ内で画像を読み込み、変換します。サーバーにコピーが残らないため、削除を待つ必要もありません。タブを閉じると、作業中のファイルはページから消えます。",
    faqTitle: "画像変換についてよくある質問",
    faq: [
      { question: "PicLiteはオンライン画像変換ツールですか？", answer: "はい。ブラウザで動くオンライン画像変換ツールです。JPG、PNG、WebP、HEICを、ファイルをサーバーに送らずに変換できます。" },
      { question: "アップロードせずにHEICをJPGに変換できますか？", answer: "はい。HEICまたはHEIFの写真を選び、出力形式をJPGのままにして変換してください。元の写真がアップロードされることはありません。" },
      { question: "写真を1MB以下にするにはどうすればよいですか？", answer: "JPGまたはWebPを選び、目標ファイルサイズを1000KB以下に設定します。縦横のピクセル数は変えずに画質だけを最低40%まで下げるため、非常に大きな写真では目標を超えることがあります。" },
      { question: "変換すると画質は落ちますか？", answer: "PNGは無劣化で保存されます。JPGとWebPは圧縮によって画質が変わり、目標サイズを小さくするほど影響が大きくなります。JPGをPNGに変換しても、失われた画質は戻りません。" },
      { question: "PDFからJPG、画像からPDFへの変換もできますか？", answer: "はい。PDFの各ページを画像として保存でき、複数の画像を1つのPDFにまとめることもできます。パスワード付きのPDFは開けません。" },
      { question: "写真の位置情報は残りますか？", answer: "残りません。新しい画像ファイルを作成するため、EXIFやGPSの情報は引き継がれません。撮影日時や場所が必要な場合は、元の写真を保管してください。" },
      { question: "PicLiteはオープンソースですか？", answer: "はい。MITライセンスでGitHubに公開しています。コードを読む、自分で動かす、サーバーに設置するなどして、処理の内容を確かめられます。" },
    ],
    toolsTitle: "画像・PDFツール一覧",
    openTool: "ツールを開く",
    keywords: ["画像変換", "画像 圧縮", "画像変換 オンライン", "HEIC JPG 変換", "画像 PDF 変換", "PDF JPG 変換", "画像変換 アップロード不要"],
  },
  es: {
    kicker: "Herramientas de imagen en el navegador",
    title: "Convertir y comprimir imágenes online, sin subirlas",
    intro:
      "Con PicLite conviertes imágenes directamente en el navegador: HEIC a JPG, PNG a JPG, WebP a JPG, JPG a PNG, imágenes a PDF y páginas PDF a JPG. También puedes reducir el peso de una foto hasta el tamaño que elijas. Es gratis, no pide registro y tus archivos no se envían a ningún servidor.",
    featuresTitle: "Qué puedes hacer con PicLite",
    features: [
      {
        title: "Fotos del iPhone: HEIC a JPG",
        body: "¿Windows no abre una foto HEIC o una web no la acepta? Conviértela a JPG, un formato que reconoce casi cualquier programa.",
      },
      {
        title: "JPG, PNG y WebP",
        body: "Cambia entre los formatos de imagen más habituales. También puedes abrir archivos AVIF y BMP y guardarlos en cualquiera de ellos.",
      },
      {
        title: "Reducir el peso de una foto",
        body: "Muchos trámites en línea y correos limitan el tamaño de los archivos. En JPG y WebP puedes fijar un objetivo de entre 50 y 2000 KB y PicLite ajusta la calidad.",
      },
      {
        title: "Imágenes y PDF",
        body: "Reúne en un solo PDF los documentos que has fotografiado, o guarda cada página de un PDF como imagen.",
      },
      {
        title: "Varios archivos a la vez",
        body: "Añade un grupo de imágenes, conviértelas de una sola vez y descarga todos los resultados en un ZIP.",
      },
      {
        title: "Sin registro y también como app",
        body: "No necesitas crear una cuenta. Puedes instalar PicLite como aplicación, y las funciones que ya hayas usado en línea quedan disponibles sin conexión.",
      },
    ],
    howTitle: "Cómo convertir una imagen en tres pasos",
    steps: [
      { title: "Añade los archivos", body: "Arrastra imágenes o un PDF, elígelos en tu dispositivo o pega una imagen desde el portapapeles." },
      { title: "Elige formato y tamaño", body: "Selecciona JPG, PNG, WebP o PDF. En JPG y WebP también puedes indicar el tamaño de archivo que necesitas." },
      { title: "Guarda el resultado", body: "Inicia la conversión y descarga los archivos uno a uno o en un ZIP. Los originales no se modifican." },
    ],
    privacyTitle: "Por qué tus imágenes siguen siendo privadas",
    privacy:
      "Muchos conversores en línea envían primero tus fotos a un servidor. PicLite las abre y las procesa en el navegador de tu dispositivo, así que no queda ninguna copia que alguien tenga que borrar. Al cerrar la pestaña, los archivos de trabajo desaparecen de la página.",
    faqTitle: "Preguntas frecuentes sobre la conversión de imágenes",
    faq: [
      { question: "¿PicLite es un conversor de imágenes en línea?", answer: "Sí. PicLite funciona en el navegador y te permite convertir JPG, PNG, WebP y HEIC sin enviar el archivo a un servidor." },
      { question: "¿Puedo convertir HEIC a JPG sin subir la foto?", answer: "Sí. Selecciona una foto HEIC o HEIF, deja JPG como formato de salida e inicia la conversión. La foto original no sale de tu dispositivo." },
      { question: "¿Cómo reduzco una foto a menos de 1 MB?", answer: "Elige JPG o WebP y ajusta el tamaño objetivo a 1000 KB o menos. PicLite solo baja la calidad, hasta un mínimo del 40 %, y mantiene las dimensiones. Por eso, una foto muy grande puede quedar por encima del objetivo." },
      { question: "¿Qué formato me conviene: JPG, PNG o WebP?", answer: "JPG va bien para fotos y es el más aceptado. PNG es mejor para capturas, texto y fondos transparentes. WebP suele ocupar menos, pero comprueba antes que la web o la app de destino lo admita." },
      { question: "¿PicLite convierte PDF a JPG e imágenes a PDF?", answer: "Sí. Puede guardar cada página de un PDF como imagen y unir varias imágenes en un PDF de varias páginas. No abre archivos PDF protegidos con contraseña." },
      { question: "¿Se conserva la ubicación de la foto?", answer: "No. PicLite crea un archivo de imagen nuevo y no copia los datos EXIF ni la posición GPS. Guarda el original si necesitas la fecha o el lugar en que se tomó." },
      { question: "¿PicLite es de código abierto?", answer: "Sí. El código está en GitHub con licencia MIT. Puedes leerlo, ejecutarlo o alojarlo tú mismo para comprobar cómo se procesan los archivos." },
    ],
    toolsTitle: "Todas las herramientas de imagen y PDF",
    openTool: "Abrir",
    keywords: ["convertir imágenes", "convertir imágenes online", "comprimir imágenes", "heic a jpg", "imagen a pdf", "pdf a jpg", "convertir imágenes sin subir"],
  },
  pt: {
    kicker: "Ferramentas de imagem no navegador",
    title: "Converter e comprimir imagens online, sem enviar arquivos",
    intro:
      "Com o PicLite você converte imagens direto no navegador: HEIC para JPG, PNG para JPG, WebP para JPG, JPG para PNG, imagens para PDF e páginas de PDF para JPG. Também dá para diminuir uma foto até o tamanho em KB que você escolher. É grátis, não exige cadastro e seus arquivos não vão para nenhum servidor.",
    featuresTitle: "O que você pode fazer com o PicLite",
    features: [
      {
        title: "Fotos do iPhone: HEIC para JPG",
        body: "O Windows não abre a foto HEIC ou o site não aceita o arquivo? Converta para JPG, formato que praticamente qualquer programa reconhece.",
      },
      {
        title: "JPG, PNG e WebP",
        body: "Troque entre os formatos de imagem mais usados. Arquivos AVIF e BMP também podem ser abertos e salvos em um desses formatos.",
      },
      {
        title: "Diminuir o tamanho da foto",
        body: "Formulários de inscrição e e-mails costumam limitar o tamanho dos anexos. Em JPG e WebP, defina uma meta de 50 a 2000 KB e o PicLite ajusta a qualidade.",
      },
      {
        title: "Imagens e PDF",
        body: "Junte em um único PDF os documentos e comprovantes que você fotografou, ou salve cada página de um PDF como imagem.",
      },
      {
        title: "Vários arquivos de uma vez",
        body: "Adicione várias imagens, converta tudo de uma só vez e baixe os resultados juntos em um arquivo ZIP.",
      },
      {
        title: "Sem cadastro e com opção de app",
        body: "Você não precisa criar conta. Dá para instalar o PicLite como aplicativo, e os recursos que você já usou online continuam disponíveis sem internet.",
      },
    ],
    howTitle: "Como converter uma imagem em três passos",
    steps: [
      { title: "Adicione os arquivos", body: "Arraste imagens ou um PDF, escolha arquivos no aparelho ou cole uma imagem da área de transferência." },
      { title: "Escolha o formato e o tamanho", body: "Selecione JPG, PNG, WebP ou PDF. Em JPG e WebP você também define o tamanho de arquivo desejado." },
      { title: "Salve o resultado", body: "Inicie a conversão e baixe os arquivos um a um ou em um ZIP. Os originais não são alterados." },
    ],
    privacyTitle: "Por que suas imagens continuam privadas",
    privacy:
      "Muitos conversores online enviam suas fotos para um servidor antes de converter. O PicLite abre e processa tudo no navegador do seu aparelho, por isso não sobra nenhuma cópia para alguém apagar depois. Ao fechar a aba, os arquivos em uso somem da página.",
    faqTitle: "Perguntas frequentes sobre conversão de imagens",
    faq: [
      { question: "O PicLite é um conversor de imagens online?", answer: "Sim. O PicLite funciona no navegador e converte JPG, PNG, WebP e HEIC sem enviar o arquivo a um servidor." },
      { question: "Dá para converter HEIC para JPG sem enviar a foto?", answer: "Sim. Selecione uma foto HEIC ou HEIF, mantenha JPG como formato de saída e inicie a conversão. A foto original não sai do seu aparelho." },
      { question: "Como deixar uma foto com menos de 1 MB?", answer: "Escolha JPG ou WebP e ajuste o tamanho alvo para 1000 KB ou menos. O PicLite reduz só a qualidade, até o mínimo de 40%, e mantém as dimensões. Por isso, uma foto muito grande pode continuar acima da meta." },
      { question: "Posso juntar várias fotos em um único PDF?", answer: "Sim. Adicione as imagens, escolha PDF e o PicLite cria um documento com uma imagem por página. O texto das fotos não é reconhecido, então o PDF continua sendo formado por imagens." },
      { question: "O PicLite também converte PDF para JPG?", answer: "Sim. Cada página do PDF vira uma imagem que você pode salvar em JPG, PNG ou WebP. PDFs protegidos por senha não podem ser abertos." },
      { question: "A localização da foto é mantida?", answer: "Não. O PicLite cria um novo arquivo de imagem e não copia os dados EXIF nem a posição do GPS. Guarde o original se precisar da data ou do local da foto." },
      { question: "O PicLite é de código aberto?", answer: "Sim. O código está no GitHub sob a licença MIT. Você pode ler, executar ou hospedar sua própria cópia para verificar como os arquivos são processados." },
    ],
    toolsTitle: "Todas as ferramentas de imagem e PDF",
    openTool: "Abrir",
    keywords: ["converter imagem", "converter imagem online", "comprimir imagem", "diminuir tamanho da foto", "heic para jpg", "imagem para pdf", "pdf para jpg"],
  },
  hi: {
    kicker: "ब्राउज़र में चलने वाला इमेज टूल",
    title: "फ़ोटो कन्वर्ट और कंप्रेस करें — ऑनलाइन, बिना अपलोड",
    intro:
      "PicLite एक मुफ़्त Image Converter और Compressor है जो सीधे आपके ब्राउज़र में चलता है। HEIC को JPG, PNG को JPG, WebP को JPG, JPG को PNG, फ़ोटो को PDF और PDF पेज को JPG में बदलें, या फ़ोटो का साइज़ KB में घटाएँ। अकाउंट की ज़रूरत नहीं है और फ़ाइलें किसी सर्वर पर नहीं जातीं।",
    featuresTitle: "PicLite से आप क्या कर सकते हैं",
    features: [
      {
        title: "iPhone फ़ोटो: HEIC से JPG",
        body: "HEIC फ़ोटो Windows पर नहीं खुल रही या वेबसाइट उसे स्वीकार नहीं कर रही? उसे JPG में बदलें, जो लगभग हर ऐप और वेबसाइट पर चलता है।",
      },
      {
        title: "JPG, PNG और WebP",
        body: "रोज़ काम आने वाले फ़ॉर्मैट को एक-दूसरे में बदलें। AVIF और BMP फ़ाइलें भी खोलकर इनमें से किसी फ़ॉर्मैट में सेव की जा सकती हैं।",
      },
      {
        title: "फ़ोटो का साइज़ KB में घटाएँ",
        body: "ऑनलाइन फ़ॉर्म में अक्सर फ़ोटो के साइज़ की सीमा होती है। JPG या WebP के लिए 50 से 2000 KB के बीच साइज़ चुनें, PicLite क्वालिटी अपने-आप सेट करता है।",
      },
      {
        title: "फ़ोटो और PDF",
        body: "मार्कशीट, रसीद या दूसरे दस्तावेज़ों की फ़ोटो को एक PDF में जोड़ें, या PDF के हर पेज को अलग इमेज के रूप में सेव करें।",
      },
      {
        title: "एक साथ कई फ़ाइलें",
        body: "कई फ़ोटो जोड़ें, उन्हें एक ही बार में बदलें और सारे नतीजे एक ZIP फ़ाइल में डाउनलोड करें।",
      },
      {
        title: "बिना अकाउंट, ऐप की तरह भी",
        body: "साइन-अप की ज़रूरत नहीं है। PicLite को फ़ोन या कंप्यूटर पर इंस्टॉल कर सकते हैं; जो सुविधाएँ आप एक बार ऑनलाइन इस्तेमाल कर चुके हैं, वे बाद में बिना इंटरनेट भी चलती हैं।",
      },
    ],
    howTitle: "तीन चरणों में फ़ोटो बदलें",
    steps: [
      { title: "फ़ाइलें जोड़ें", body: "इमेज या PDF को ड्रैग करें, अपने डिवाइस से फ़ाइल चुनें, या क्लिपबोर्ड से इमेज पेस्ट करें।" },
      { title: "फ़ॉर्मैट और साइज़ चुनें", body: "JPG, PNG, WebP या PDF चुनें। JPG और WebP में आप फ़ाइल का साइज़ भी तय कर सकते हैं।" },
      { title: "नतीजा सेव करें", body: "फ़ाइलें बदलें और उन्हें एक-एक करके या ZIP में डाउनलोड करें। आपकी मूल फ़ाइलें वैसी ही रहती हैं।" },
    ],
    privacyTitle: "आपकी फ़ोटो निजी कैसे रहती हैं",
    privacy:
      "कई ऑनलाइन कन्वर्टर पहले आपकी फ़ोटो अपने सर्वर पर भेजते हैं। PicLite उन्हें आपके ही डिवाइस के ब्राउज़र में खोलता और बदलता है, इसलिए सर्वर पर कोई कॉपी नहीं बनती। टैब बंद करते ही काम की फ़ाइलें पेज से हट जाती हैं।",
    faqTitle: "फ़ोटो बदलने से जुड़े सवाल",
    faq: [
      { question: "क्या PicLite ऑनलाइन इमेज कन्वर्टर है?", answer: "हाँ। PicLite ब्राउज़र में चलता है और JPG, PNG, WebP और HEIC फ़ाइलों को सर्वर पर भेजे बिना बदलता है।" },
      { question: "क्या HEIC को JPG में बिना अपलोड बदल सकते हैं?", answer: "हाँ। HEIC या HEIF फ़ोटो चुनें, आउटपुट फ़ॉर्मैट JPG रखें और बदलना शुरू करें। मूल फ़ोटो आपके डिवाइस से बाहर नहीं जाती।" },
      { question: "फ़ोटो को 100 KB से कम कैसे करें?", answer: "JPG चुनें और लक्षित फ़ाइल आकार 100 KB पर सेट करें। PicLite लंबाई-चौड़ाई बदले बिना सिर्फ़ क्वालिटी घटाता है, वह भी 40% से नीचे नहीं, इसलिए बहुत बड़ी फ़ोटो 100 KB से ऊपर रह सकती है। ऐसे में पहले फ़ोटो को क्रॉप या छोटा कर लें।" },
      { question: "क्या साइज़ 50 KB से कम चुना जा सकता है?", answer: "नहीं, सबसे छोटा विकल्प 50 KB है। अगर किसी फ़ॉर्म में हस्ताक्षर या फ़ोटो 20 KB की माँगी गई है, तो पहले उसकी लंबाई-चौड़ाई घटाएँ और बदलने के बाद फ़ाइल का असली साइज़ जाँच लें।" },
      { question: "क्या PicLite PDF को JPG और इमेज को PDF में बदलता है?", answer: "हाँ। PDF का हर पेज इमेज के रूप में सेव हो सकता है और कई इमेज जोड़कर एक PDF बनाई जा सकती है। पासवर्ड वाली PDF नहीं खुलती।" },
      { question: "क्या फ़ोटो की लोकेशन जानकारी बनी रहती है?", answer: "नहीं। PicLite नई इमेज फ़ाइल बनाता है और EXIF या GPS जानकारी कॉपी नहीं करता। तारीख या जगह की जानकारी चाहिए तो मूल फ़ोटो सँभालकर रखें।" },
      { question: "क्या PicLite ओपन सोर्स है?", answer: "हाँ। इसका कोड MIT लाइसेंस के साथ GitHub पर उपलब्ध है। आप उसे पढ़ सकते हैं, चला सकते हैं या खुद होस्ट करके देख सकते हैं कि फ़ाइलें कैसे प्रोसेस होती हैं।" },
    ],
    toolsTitle: "सभी इमेज और PDF टूल",
    openTool: "टूल खोलें",
    keywords: ["image converter", "photo converter", "image compressor", "photo ka size kam kare", "heic to jpg", "photo to pdf", "pdf to jpg", "फ़ोटो कन्वर्ट"],
  },
  ko: {
    kicker: "브라우저에서 쓰는 이미지 도구",
    title: "이미지 변환과 사진 용량 줄이기, 업로드 없이",
    intro:
      "PicLite는 브라우저에서 바로 쓰는 무료 이미지 변환·압축 도구입니다. HEIC를 JPG로, PNG와 WebP를 JPG로, JPG를 PNG로 바꾸고, 사진을 PDF로 묶거나 PDF 페이지를 JPG로 저장할 수 있습니다. 회원가입이 필요 없고 파일은 서버로 전송되지 않습니다.",
    featuresTitle: "PicLite로 할 수 있는 일",
    features: [
      {
        title: "아이폰 사진 HEIC를 JPG로",
        body: "윈도우 PC에서 열리지 않거나 사이트에 첨부되지 않는 HEIC 사진을 대부분의 프로그램에서 열리는 JPG로 바꿉니다.",
      },
      {
        title: "JPG, PNG, WebP 변환",
        body: "자주 쓰는 이미지 형식을 서로 바꿀 수 있습니다. AVIF와 BMP 파일도 열어서 이 형식 중 하나로 저장할 수 있습니다.",
      },
      {
        title: "제한 용량에 맞춰 사진 줄이기",
        body: "원서 접수나 민원 서류, 메일 첨부에는 용량 제한이 있는 경우가 많습니다. JPG나 WebP에서 50~2000KB 사이의 목표 크기를 정하면 품질이 자동으로 조정됩니다.",
      },
      {
        title: "사진과 PDF 변환",
        body: "휴대폰으로 찍은 서류와 영수증을 PDF 하나로 묶거나, PDF의 각 페이지를 이미지로 저장합니다.",
      },
      {
        title: "여러 장을 한 번에",
        body: "사진 여러 장을 추가해 한꺼번에 변환하고, 결과를 ZIP 파일 하나로 내려받을 수 있습니다.",
      },
      {
        title: "가입 없이, 앱처럼",
        body: "계정을 만들 필요가 없습니다. 휴대폰이나 PC에 앱으로 설치할 수 있고, 온라인에서 한 번 사용한 기능은 이후 오프라인에서도 쓸 수 있습니다.",
      },
    ],
    howTitle: "이미지 변환 방법 3단계",
    steps: [
      { title: "파일 추가", body: "이미지나 PDF를 끌어다 놓거나 기기에서 선택하세요. 클립보드에 복사한 이미지를 붙여넣어도 됩니다." },
      { title: "형식과 용량 선택", body: "JPG, PNG, WebP, PDF 중에서 고르세요. JPG와 WebP는 원하는 파일 크기도 정할 수 있습니다." },
      { title: "결과 저장", body: "변환한 파일을 하나씩 또는 ZIP으로 내려받으세요. 원본 파일은 바뀌지 않습니다." },
    ],
    privacyTitle: "사진이 밖으로 나가지 않는 이유",
    privacy:
      "많은 온라인 변환 사이트는 사진을 먼저 서버로 보냅니다. PicLite는 사용 중인 기기의 브라우저 안에서 사진을 열고 변환하므로 서버에 남는 사본이 없습니다. 탭을 닫으면 작업하던 파일도 페이지에서 사라집니다.",
    faqTitle: "이미지 변환 자주 묻는 질문",
    faq: [
      { question: "PicLite는 온라인 이미지 변환기인가요?", answer: "네. 브라우저에서 실행되는 온라인 이미지 변환기입니다. JPG, PNG, WebP, HEIC 파일을 서버로 보내지 않고 변환할 수 있습니다." },
      { question: "업로드 없이 HEIC를 JPG로 변환할 수 있나요?", answer: "네. HEIC 또는 HEIF 사진을 선택하고 출력 형식을 JPG로 둔 채 변환하세요. 원본 사진은 업로드되지 않습니다." },
      { question: "사진 용량을 100KB 이하로 줄일 수 있나요?", answer: "JPG를 고르고 목표 파일 크기를 100KB로 맞추세요. 가로세로 크기는 그대로 두고 품질만 최저 40%까지 낮추기 때문에, 해상도가 높은 사진은 100KB를 넘을 수 있습니다. 이때는 사진을 먼저 자르거나 크기를 줄인 뒤 다시 변환하세요." },
      { question: "증명사진의 가로세로 픽셀도 바꿀 수 있나요?", answer: "아니요. PicLite는 형식과 용량만 바꾸고 픽셀 크기는 유지합니다. 정해진 규격이 있다면 사진 편집 앱에서 먼저 크기를 맞춘 다음 용량을 줄이세요." },
      { question: "PDF를 JPG로, 사진을 PDF로 바꿀 수 있나요?", answer: "네. PDF의 각 페이지를 이미지로 저장하고, 여러 사진을 PDF 하나로 묶을 수 있습니다. 비밀번호가 걸린 PDF는 열 수 없습니다." },
      { question: "사진의 위치 정보가 남나요?", answer: "아니요. 새 이미지 파일을 만들기 때문에 EXIF와 GPS 정보는 복사되지 않습니다. 촬영 날짜나 장소가 필요하면 원본을 보관하세요." },
      { question: "PicLite는 오픈 소스인가요?", answer: "네. 코드는 MIT 라이선스로 GitHub에 공개되어 있습니다. 직접 읽거나 실행하고, 자체 서버에 올려 파일 처리 방식을 확인할 수 있습니다." },
    ],
    toolsTitle: "이미지·PDF 도구 모음",
    openTool: "도구 열기",
    keywords: ["이미지 변환", "사진 용량 줄이기", "이미지 압축", "HEIC JPG 변환", "사진 PDF 변환", "PDF JPG 변환", "업로드 없는 이미지 변환"],
  },
  ru: {
    kicker: "Инструменты для изображений в браузере",
    title: "Конвертировать и сжать изображения онлайн без отправки на сервер",
    intro:
      "PicLite конвертирует изображения прямо в браузере: HEIC в JPG, PNG в JPG, WebP в JPG, JPG в PNG, изображения в PDF и страницы PDF в JPG. Ещё можно уменьшить вес фото до нужного размера. Это бесплатно, без регистрации, и файлы не отправляются на сервер.",
    featuresTitle: "Что можно сделать в PicLite",
    features: [
      {
        title: "Фото с iPhone: HEIC в JPG",
        body: "Снимок HEIC не открывается в Windows или сайт его не принимает? Сохраните его в JPG — этот формат понимает почти любая программа.",
      },
      {
        title: "JPG, PNG и WebP",
        body: "Переводите изображения из одного популярного формата в другой. Файлы AVIF и BMP тоже можно открыть и сохранить в любом из них.",
      },
      {
        title: "Уменьшить вес фото",
        body: "Онлайн-анкеты и почта часто ограничивают размер файла. Для JPG и WebP задайте цель от 50 до 2000 КБ, и PicLite сам подберёт качество.",
      },
      {
        title: "Изображения и PDF",
        body: "Соберите сфотографированные документы и чеки в один PDF или сохраните каждую страницу PDF отдельным изображением.",
      },
      {
        title: "Несколько файлов сразу",
        body: "Добавьте несколько изображений, обработайте их за один раз и скачайте результаты одним ZIP-архивом.",
      },
      {
        title: "Без регистрации, можно установить",
        body: "Учётная запись не нужна. PicLite можно установить как приложение, а функции, которыми вы уже пользовались онлайн, будут работать и без интернета.",
      },
    ],
    howTitle: "Как конвертировать изображение за три шага",
    steps: [
      { title: "Добавьте файлы", body: "Перетащите изображения или PDF, выберите файлы на устройстве или вставьте картинку из буфера обмена." },
      { title: "Выберите формат и размер", body: "Укажите JPG, PNG, WebP или PDF. Для JPG и WebP можно также задать желаемый размер файла." },
      { title: "Сохраните результат", body: "Запустите конвертацию и скачайте файлы по одному или в ZIP-архиве. Оригиналы останутся без изменений." },
    ],
    privacyTitle: "Почему ваши фото остаются у вас",
    privacy:
      "Многие онлайн-конвертеры сначала отправляют фото на свой сервер. PicLite открывает и обрабатывает их в браузере на вашем устройстве, поэтому на сервере не остаётся копии, которую пришлось бы удалять. Когда вы закрываете вкладку, рабочие файлы исчезают со страницы.",
    faqTitle: "Частые вопросы о конвертации изображений",
    faq: [
      { question: "PicLite — это онлайн-конвертер изображений?", answer: "Да. PicLite работает в браузере и конвертирует JPG, PNG, WebP и HEIC, не отправляя файл на сервер." },
      { question: "Можно ли перевести HEIC в JPG, не отправляя фото на сервер?", answer: "Да. Выберите фото HEIC или HEIF, оставьте JPG в качестве формата и запустите конвертацию. Оригинал не покидает ваше устройство." },
      { question: "Как уменьшить фото до 1 МБ?", answer: "Выберите JPG или WebP и задайте целевой размер 1000 КБ или меньше. PicLite снижает только качество, но не ниже 40 %, и не меняет размеры в пикселях. Поэтому очень большое фото может остаться тяжелее заданного." },
      { question: "Почему файл PNG получился больше исходного?", answer: "PNG сохраняет каждый пиксель без потерь, поэтому фотографии в нём обычно весят больше, чем в JPG. Для снимков выбирайте JPG или WebP, а PNG оставьте для скриншотов, текста и прозрачного фона." },
      { question: "PicLite конвертирует PDF в JPG и изображения в PDF?", answer: "Да. Каждую страницу PDF можно сохранить как изображение, а несколько изображений — объединить в один PDF. Файлы PDF, защищённые паролем, не открываются." },
      { question: "Сохраняется ли место съёмки?", answer: "Нет. PicLite создаёт новый файл и не копирует в него данные EXIF и GPS. Сохраните оригинал, если вам нужны дата или место съёмки." },
      { question: "У PicLite открытый исходный код?", answer: "Да. Код опубликован на GitHub по лицензии MIT. Его можно изучить, запустить или разместить у себя и проверить, как обрабатываются файлы." },
    ],
    toolsTitle: "Все инструменты для изображений и PDF",
    openTool: "Открыть",
    keywords: ["конвертер изображений", "конвертер фото онлайн", "сжать фото", "уменьшить вес фото", "heic в jpg", "фото в pdf", "pdf в jpg"],
  },
  ar: {
    kicker: "أدوات صور تعمل في المتصفح",
    title: "تحويل الصور وضغطها أونلاين دون رفعها",
    intro:
      "يحوّل PicLite صورك داخل المتصفح مباشرة: من HEIC إلى JPG، ومن PNG إلى JPG، ومن WebP إلى JPG، ومن JPG إلى PNG، ومن الصور إلى PDF، ومن صفحات PDF إلى JPG. ويمكنك أيضاً تصغير حجم الصورة إلى الحجم الذي تحدده. الأداة مجانية ولا تتطلب حساباً، ولا تُرسل ملفاتك إلى أي خادم.",
    featuresTitle: "ماذا يمكنك أن تفعل باستخدام PicLite",
    features: [
      {
        title: "صور iPhone: من HEIC إلى JPG",
        body: "هل لا تفتح صورة HEIC على Windows أو يرفضها أحد المواقع؟ حوّلها إلى JPG، وهي صيغة تدعمها معظم البرامج والمواقع.",
      },
      {
        title: "JPG وPNG وWebP",
        body: "بدّل بين صيغ الصور الأكثر استخداماً. ويمكنك كذلك فتح ملفات AVIF وBMP وحفظها بإحدى هذه الصيغ.",
      },
      {
        title: "تصغير حجم الصورة",
        body: "كثيراً ما تضع نماذج التقديم الإلكترونية والبريد حداً لحجم الملف. حدّد لصيغتي JPG وWebP حجماً بين 50 و2000 كيلوبايت، وسيضبط PicLite الجودة تلقائياً.",
      },
      {
        title: "الصور وملفات PDF",
        body: "اجمع صور المستندات والإيصالات في ملف PDF واحد، أو احفظ كل صفحة من ملف PDF كصورة مستقلة.",
      },
      {
        title: "عدة ملفات دفعة واحدة",
        body: "أضف مجموعة من الصور وحوّلها مرة واحدة، ثم نزّل النتائج كلها في ملف ZIP.",
      },
      {
        title: "بلا حساب، ويمكن تثبيته كتطبيق",
        body: "لا حاجة إلى التسجيل. يمكنك تثبيت PicLite كتطبيق، والميزات التي استخدمتها مرة أثناء الاتصال تبقى متاحة لاحقاً بلا إنترنت.",
      },
    ],
    howTitle: "كيفية تحويل صورة في ثلاث خطوات",
    steps: [
      { title: "أضف الملفات", body: "اسحب الصور أو ملف PDF إلى الصفحة، أو اختر الملفات من جهازك، أو الصق صورة من الحافظة." },
      { title: "اختر الصيغة والحجم", body: "اختر JPG أو PNG أو WebP أو PDF. ومع JPG وWebP يمكنك أيضاً تحديد حجم الملف المطلوب." },
      { title: "احفظ النتيجة", body: "ابدأ التحويل ثم نزّل الملفات واحداً تلو الآخر أو في ملف ZIP. تبقى ملفاتك الأصلية كما هي." },
    ],
    privacyTitle: "لماذا تبقى صورك خاصة",
    privacy:
      "ترسل كثير من مواقع التحويل صورك إلى خادم أولاً. أما PicLite فيفتحها ويعالجها داخل المتصفح على جهازك، فلا تبقى على الخادم نسخة تحتاج إلى حذف. وعند إغلاق علامة التبويب تختفي ملفات العمل من الصفحة.",
    faqTitle: "أسئلة شائعة عن تحويل الصور",
    faq: [
      { question: "هل PicLite محوّل صور عبر الإنترنت؟", answer: "نعم. يعمل PicLite داخل المتصفح ويحوّل ملفات JPG وPNG وWebP وHEIC دون إرسالها إلى خادم." },
      { question: "هل يمكن تحويل HEIC إلى JPG دون رفع الصورة؟", answer: "نعم. اختر صورة HEIC أو HEIF، واترك JPG كصيغة الإخراج، ثم ابدأ التحويل. لا تغادر الصورة الأصلية جهازك." },
      { question: "كيف أجعل حجم الصورة أقل من 1 ميغابايت؟", answer: "اختر JPG أو WebP واضبط الحجم المستهدف على 1000 كيلوبايت أو أقل. يخفّض PicLite الجودة فقط، بحد أدنى 40%، ولا يغيّر أبعاد الصورة، لذلك قد تبقى الصورة الكبيرة جداً أكبر من الحجم المطلوب." },
      { question: "هل يمكن جمع عدة صور في ملف PDF واحد؟", answer: "نعم. أضف الصور واختر PDF، وسينشئ PicLite مستنداً فيه صورة واحدة في كل صفحة. لا تتعرف الأداة على النص داخل الصور، فيبقى محتوى الملف صوراً." },
      { question: "هل يحوّل PicLite ملفات PDF إلى JPG؟", answer: "نعم. تتحول كل صفحة إلى صورة يمكنك حفظها بصيغة JPG أو PNG أو WebP. ولا يمكن فتح ملفات PDF المحمية بكلمة مرور." },
      { question: "هل تبقى معلومات موقع التقاط الصورة؟", answer: "لا. ينشئ PicLite ملف صورة جديداً ولا ينسخ بيانات EXIF أو GPS. احتفظ بالصورة الأصلية إذا كنت تحتاج إلى تاريخ التقاطها أو مكانه." },
      { question: "هل PicLite مفتوح المصدر؟", answer: "نعم. الشيفرة منشورة على GitHub برخصة MIT، ويمكنك قراءتها أو تشغيلها أو استضافتها بنفسك للتحقق من طريقة معالجة الملفات." },
    ],
    toolsTitle: "كل أدوات الصور وPDF",
    openTool: "فتح الأداة",
    keywords: ["تحويل الصور", "محول الصور", "ضغط الصور", "تصغير حجم الصورة", "تحويل heic إلى jpg", "تحويل الصور إلى pdf", "تحويل pdf إلى jpg"],
  },
} satisfies Partial<Record<Locale, RootSeoCopy>>;
