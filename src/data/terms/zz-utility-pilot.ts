import type { TermEntry } from '../../types/dictionary.ts'

export const UTILITY_PILOT = [
  {
    "id": "ime-composition-guard",
    "domain": "web-ui",
    "subCategory": {
      "en": "Forms and input",
      "fr": "Formulaires et saisie"
    },
    "term": "IME Composition Guard",
    "localTerm": {
      "fr": "Protection de la saisie IME"
    },
    "shortDef": {
      "en": "Ignoring submit or shortcut keys while an input method editor is still assembling text, such as selecting Japanese characters.",
      "fr": "Ne pas déclencher l’envoi ou un raccourci pendant qu’une méthode de saisie compose encore du texte, par exemple lors du choix de caractères japonais."
    },
    "whyItMatters": {
      "en": "Enter can confirm the current text candidate without meaning Send or Search. The application must let the input method finish first.",
      "fr": "Entrée peut valider le caractère proposé sans vouloir dire Envoyer ou Rechercher. L’application doit laisser la composition se terminer."
    },
    "symptoms": {
      "en": [
        "pressing Enter sends Japanese text too soon",
        "Chinese candidate selection submits the form",
        "Korean typing triggers shortcuts",
        "IME enter submits chat"
      ],
      "fr": [
        "Entrée envoie le texte japonais trop tôt",
        "le choix d’un caractère chinois soumet le formulaire",
        "la saisie coréenne déclenche des raccourcis",
        "Entrée envoie le chat pendant la composition"
      ]
    },
    "promptTemplate": {
      "en": "For the message input, do not submit on Enter while KeyboardEvent.isComposing is true or the field reports an active composition session. Test committing a Japanese candidate with Enter, then pressing Enter again to send exactly once. Keep the explicit Send button accessible.",
      "fr": "Dans la zone de message, n’envoie rien sur Entrée tant que KeyboardEvent.isComposing est vrai ou qu’une composition est active. Teste la validation d’un caractère japonais avec Entrée, puis un second appui pour envoyer une seule fois. Laisse le bouton Envoyer accessible."
    },
    "vaguePrompt": {
      "en": "Fix Enter for non-English keyboards.",
      "fr": "Corrige la touche Entrée sur les claviers non anglophones."
    },
    "demoSpec": {
      "kind": "prompt-diff",
      "vague": {
        "en": "Fix Enter for non-English keyboards.",
        "fr": "Corrige la touche Entrée sur les claviers non anglophones.",
        "ja": "英語以外のキーボードでEnterの動作を直して。",
        "zh": "修一下非英语键盘的回车行为。"
      },
      "precise": {
        "en": "For the message input, do not submit on Enter while KeyboardEvent.isComposing is true or the field reports an active composition session. Test committing a Japanese candidate with Enter, then pressing Enter again to send exactly once. Keep the explicit Send button accessible.",
        "fr": "Dans la zone de message, n’envoie rien sur Entrée tant que KeyboardEvent.isComposing est vrai ou qu’une composition est active. Teste la validation d’un caractère japonais avec Entrée, puis un second appui pour envoyer une seule fois. Laisse le bouton Envoyer accessible."
      },
      "outcome": {
        "en": "The first Enter commits the Japanese text; the next submits the completed message.",
        "fr": "Le premier appui valide le texte japonais ; le suivant envoie le message complet.",
        "ja": "最初のEnterで日本語入力を確定し、次のEnterで完成したメッセージを送信する。",
        "zh": "第一次回车确认输入法文字，下一次回车才发送完整消息。"
      }
    },
    "references": [
      {
        "source": "W3C",
        "label": {
          "en": "UI Events: KeyboardEvent.isComposing",
          "fr": "UI Events : KeyboardEvent.isComposing",
          "ja": "W3C UI Events：KeyboardEvent.isComposing",
          "zh": "W3C UI Events：KeyboardEvent.isComposing"
        },
        "url": "https://www.w3.org/TR/uievents/#dom-keyboardevent-iscomposing"
      }
    ]
  },
  {
    "id": "integer-minor-units",
    "domain": "engineering",
    "subCategory": {
      "en": "Data representation",
      "fr": "Représentation des données"
    },
    "term": "Integer Minor Units",
    "localTerm": {
      "fr": "Montants en unités mineures entières"
    },
    "shortDef": {
      "en": "Representing monetary amounts as integer multiples of the currency’s minor unit: 19.99 EUR becomes 1999 cents, while 120 JPY remains 120 yen.",
      "fr": "Représenter un montant comme un nombre entier d’unités mineures : 19,99 EUR deviennent 1 999 centimes, tandis que 120 JPY restent 120 yens."
    },
    "whyItMatters": {
      "en": "It avoids rounding artifacts when adding prices and prevents applying a two-decimal assumption to every currency.",
      "fr": "Cela évite les erreurs d’arrondi lors de l’addition et l’hypothèse erronée que toutes les monnaies ont deux décimales."
    },
    "symptoms": {
      "en": [
        "bill has one cent difference",
        "money floating point bug",
        "decimal price total is wrong",
        "yen got multiplied by 100"
      ],
      "fr": [
        "le total affiche un centime d’écart",
        "erreur de virgule flottante sur un prix",
        "le total décimal est faux",
        "le prix en yens est multiplié par cent"
      ]
    },
    "promptTemplate": {
      "en": "Store amounts as an integer minor-unit value plus ISO currency code; convert from a decimal string using the currency-specific scale, not a float multiplication. Test that 19.99 EUR + 0.01 EUR displays as 20.00 EUR and that 120 JPY is stored as 120. Reject mixed-currency totals.",
      "fr": "Stocke les montants comme un entier en unités mineures et un code de devise ISO. Convertis depuis une chaîne décimale avec l’échelle de la devise, sans multiplier un flottant. Vérifie que 19,99 EUR + 0,01 EUR donnent 20,00 EUR et que 120 JPY sont stockés sous la valeur 120. Refuse les totaux de devises différentes."
    },
    "vaguePrompt": {
      "en": "Add up the prices and round them at the end.",
      "fr": "Additionne les prix et arrondis à la fin."
    },
    "demoSpec": {
      "kind": "prompt-diff",
      "vague": {
        "en": "Add up the prices and round them at the end.",
        "fr": "Additionne les prix et arrondis à la fin.",
        "ja": "価格を全部足して、最後に丸めて。",
        "zh": "把这些价格加起来，最后再四舍五入。"
      },
      "precise": {
        "en": "Store amounts as an integer minor-unit value plus ISO currency code; convert from a decimal string using the currency-specific scale, not a float multiplication. Test that 19.99 EUR + 0.01 EUR displays as 20.00 EUR and that 120 JPY is stored as 120. Reject mixed-currency totals.",
        "fr": "Stocke les montants comme un entier en unités mineures et un code de devise ISO. Convertis depuis une chaîne décimale avec l’échelle de la devise, sans multiplier un flottant. Vérifie que 19,99 EUR + 0,01 EUR donnent 20,00 EUR et que 120 JPY sont stockés sous la valeur 120. Refuse les totaux de devises différentes."
      },
      "outcome": {
        "en": "Exact sums keep the correct minor-unit count for each supported currency.",
        "fr": "Le total exact conserve le bon nombre d’unités mineures pour chaque devise prise en charge.",
        "ja": "通貨ごとの最小単位を保ったまま、合計を正確に計算できる。",
        "zh": "按各币种的最小货币单位精确求和。"
      }
    },
    "references": [
      {
        "source": "Stripe Docs",
        "label": {
          "en": "Currency minor units and exceptions",
          "fr": "Unités mineures et exceptions par devise",
          "ja": "Stripe：通貨の最小単位",
          "zh": "Stripe：最小货币单位"
        },
        "url": "https://docs.stripe.com/currencies#minor-units"
      }
    ]
  },
  {
    "id": "waveform-audio-sync",
    "describedAs": {
      "en": [
        "audio slightly delayed", "lips ahead of sound", "mouth moves before words", "line up separate mic recording",
        "sound out of sync with picture", "voice comes too early", "clap does not match the image", "video and sound drift apart",
      ],
      "fr": [
        "audio légèrement décalé", "lèvres en avance sur le son", "bouche qui bouge avant les mots", "caler le micro externe",
        "son décalé de l’image", "voix qui arrive trop tôt", "claquement décalé de l’image", "vidéo et son se décalent",
      ],
    },
    "domain": "video",
    "subCategory": {
      "en": "Import and synchronization",
      "fr": "Import et synchronisation"
    },
    "term": "Waveform Audio Sync",
    "localTerm": {
      "fr": "Synchronisation par forme d’onde"
    },
    "shortDef": {
      "en": "Lining up a camera’s reference audio and a separate microphone track by matching the waveforms of sounds recorded by both.",
      "fr": "Aligner le son témoin de la caméra et celui du micro séparé grâce aux formes d’onde des sons enregistrés par les deux appareils."
    },
    "whyItMatters": {
      "en": "The mic can replace the camera sound while remaining aligned with mouths and impacts. A second check near the end can expose drift.",
      "fr": "On remplace le son caméra par celui du micro sans perdre la synchro des lèvres ou des impacts. Un contrôle en fin de prise révèle une éventuelle dérive."
    },
    "symptoms": {
      "en": [
        "external microphone does not match lips",
        "sync a WAV to the camera file",
        "clap is in different places in both recordings",
        "audio drifts on a long take"
      ],
      "fr": [
        "le micro externe ne colle pas aux lèvres",
        "synchroniser un WAV avec la vidéo caméra",
        "le clap tombe à deux endroits selon la piste",
        "le son dérive sur une longue prise"
      ]
    },
    "promptTemplate": {
      "en": "Align the external WAV to the camera scratch track by matching the clap waveform. Keep the aligned camera track muted as a reference. Check a sharp sound or lip closure at the beginning and end of the take; if the residual offset grows, flag clock drift separately instead of sliding the whole clip again.",
      "fr": "Aligne le WAV externe sur la piste témoin de la caméra en faisant coïncider la forme d’onde du clap. Garde le son caméra aligné mais coupé. Contrôle un son bref ou une fermeture de lèvres au début et à la fin ; si l’écart augmente, signale une dérive d’horloge plutôt que de décaler encore toute la prise."
    },
    "vaguePrompt": {
      "en": "Replace the camera audio with this WAV.",
      "fr": "Remplace le son de la caméra par ce WAV."
    },
    "demoSpec": {
      "kind": "prompt-diff",
      "vague": {
        "en": "Replace the camera audio with this WAV.",
        "fr": "Remplace le son de la caméra par ce WAV.",
        "ja": "このWAVでカメラの音を置き換えて。",
        "zh": "用这个 WAV 换掉相机的声音。"
      },
      "precise": {
        "en": "Align the external WAV to the camera scratch track by matching the clap waveform. Keep the aligned camera track muted as a reference. Check a sharp sound or lip closure at the beginning and end of the take; if the residual offset grows, flag clock drift separately instead of sliding the whole clip again.",
        "fr": "Aligne le WAV externe sur la piste témoin de la caméra en faisant coïncider la forme d’onde du clap. Garde le son caméra aligné mais coupé. Contrôle un son bref ou une fermeture de lèvres au début et à la fin ; si l’écart augmente, signale une dérive d’horloge plutôt que de décaler encore toute la prise."
      },
      "outcome": {
        "en": "The clean microphone follows the picture, with a specific check for drift.",
        "fr": "Le son du micro suit l’image, avec un contrôle distinct de la dérive.",
        "ja": "外部マイクの音声を映像に合わせ、収録機器間の時間のずれも確認する。",
        "zh": "外录音轨和画面对齐，并检查是否存在随时间累积的偏移。"
      }
    },
    "references": [
      {
        "source": "Blackmagic Design",
        "label": {
          "en": "DaVinci Resolve editor guide: syncing production audio",
          "fr": "Guide de montage DaVinci Resolve : synchroniser le son de tournage",
          "ja": "Blackmagic Design：撮影音声の同期",
          "zh": "Blackmagic Design：同步现场录制的音频"
        },
        "url": "https://documents.blackmagicdesign.com/UserManuals/DaVinci-Resolve-17-Editors-Guide.pdf#page=104"
      },
      {
        "label": {
          "en": "Adobe Premiere: synchronize clips in the timeline",
          "fr": "Adobe Premiere : synchroniser les éléments dans le montage",
          "ja": "Adobe Premiere：タイムライン上でクリップを同期",
          "zh": "Adobe Premiere：在时间轴上同步剪辑"
        },
        "url": "https://helpx.adobe.com/premiere/desktop/add-audio-effects/basic-audio-editing/synchronize-clips-in-the-timeline-panel.html",
        "source": "Adobe"
      }
    ]
  },
  {
    "id": "variable-frame-rate-cfr",
    "domain": "video",
    "subCategory": {
      "en": "Media conforming",
      "fr": "Conformation des médias"
    },
    "term": "Variable vs Constant Frame Rate (VFR/CFR)",
    "localTerm": {
      "fr": "Cadence variable ou constante (VFR/CFR)"
    },
    "shortDef": {
      "en": "A variable-rate file changes the time between frames; a constant-rate file places frames at regular intervals.",
      "fr": "Dans un fichier à cadence variable, le temps entre les images change. À cadence constante, les images sont espacées régulièrement."
    },
    "whyItMatters": {
      "en": "A phone clip labelled 30 fps can still have variable timestamps. Conforming it from those timestamps can make editing and audio sync more reliable.",
      "fr": "Un clip de téléphone indiqué à 30 i/s peut avoir des horodatages irréguliers. Le conformer à partir de ces horodatages peut fiabiliser le montage et la synchro son."
    },
    "symptoms": {
      "en": [
        "phone video drifts out of sync in the editor",
        "screen recording says 30 fps but timing jumps",
        "VFR to CFR without changing duration",
        "video frames are not evenly timed"
      ],
      "fr": [
        "la vidéo du téléphone se désynchronise au montage",
        "l’enregistrement d’écran à 30 i/s saute",
        "convertir VFR en CFR sans changer la durée",
        "les images ne sont pas espacées régulièrement"
      ]
    },
    "promptTemplate": {
      "en": "Inspect per-frame timestamps before ingest. For a variable-rate phone clip that drifts in this 30 fps edit, make a constant-30-fps intermediate from the source timing, retaining duration and audio sync rather than reinterpreting playback speed. Keep the original and verify start and end sync after import.",
      "fr": "Inspecte les horodatages de chaque image avant l’import. Pour un clip de téléphone à cadence variable qui dérive dans ce montage à 30 i/s, crée un intermédiaire à 30 i/s constant à partir des horodatages source, sans changer la durée ni la synchro son. Garde l’original et vérifie l’alignement au début et à la fin après import."
    },
    "vaguePrompt": {
      "en": "Set all the phone clips to 30 fps and try again.",
      "fr": "Passe tous les plans du téléphone à 30 i/s et réessaie."
    },
    "demoSpec": {
      "kind": "prompt-diff",
      "vague": {
        "en": "Set all the phone clips to 30 fps and try again.",
        "fr": "Passe tous les plans du téléphone à 30 i/s et réessaie.",
        "ja": "スマホで撮ったクリップを全部30 fpsにして試して。",
        "zh": "把手机拍的片段都改成每秒 30 帧再试。"
      },
      "precise": {
        "en": "Inspect per-frame timestamps before ingest. For a variable-rate phone clip that drifts in this 30 fps edit, make a constant-30-fps intermediate from the source timing, retaining duration and audio sync rather than reinterpreting playback speed. Keep the original and verify start and end sync after import.",
        "fr": "Inspecte les horodatages de chaque image avant l’import. Pour un clip de téléphone à cadence variable qui dérive dans ce montage à 30 i/s, crée un intermédiaire à 30 i/s constant à partir des horodatages source, sans changer la durée ni la synchro son. Garde l’original et vérifie l’alignement au début et à la fin après import."
      },
      "outcome": {
        "en": "The edit uses regular frame spacing without playing the source faster or slower.",
        "fr": "Le montage utilise des images régulièrement espacées sans accélérer ni ralentir la source.",
        "ja": "元の映像の再生速度を変えず、編集用のフレーム間隔を一定にする。",
        "zh": "让剪辑素材的帧间隔保持一致，不改变原片的播放速度。"
      }
    },
    "references": [
      {
        "source": "HandBrake",
        "label": {
          "en": "How variable and constant frame rates work",
          "fr": "Fonctionnement des cadences variable et constante",
          "ja": "HandBrake：フレームレートの設定",
          "zh": "HandBrake：帧率设置"
        },
        "url": "https://handbrake.fr/docs/en/latest/technical/frame-rates.html"
      }
    ]
  }
] satisfies TermEntry[]
