<template>
  <div class="container max-w-[22.5rem] text-center">
    <div class="brain-icon">
      🧠
    </div>

    <h1 class="title">{{ $t('learning.pickTitle') }}</h1>
    <p class="subtitle">{{ $t('learning.pickSubtitle') }}</p>

    <div class="learning-styles">
      <button class="style-button" @click="learningStyle = 'visual'">
        {{ $t('learning.visual') }}
      </button>
      <button class="style-button" @click="learningStyle = 'auditory'">
        {{ $t('learning.auditory') }}
      </button>
      <button class="style-button" @click="learningStyle = 'verbal'">
        {{ $t('learning.verbal') }}
      </button>

      <span class="separator"></span>

      <div class="style-button mixed-mode" @click="learningStyle = 'mixed'">
        {{ $t('learning.mixed') }}
      </div>
    </div>

    <p class="footer-text">
      {{ $t('learning.footer') }}
    </p>
    <div class="flex gap-xs justify-center pt-s">
        <img @click="i18n.setLocale('de')" class="size-m object-cover rounded-full" src="/assets/img/de.png">
        <img @click="i18n.setLocale('en')" class="size-m object-cover rounded-full" src="/assets/img/en.png">
    </div>
  </div>
</template>

<script setup lang="ts">
const styles = ["visual", "auditory", "verbal", "mixed"];
const { learningStyle } = useQuiz()
const i18n = useI18n()
</script>

<style lang="scss">
        .brain-icon {
            width: 64px;
            height: 64px;
            margin: 0 auto 24px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 32px;
            animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }

        .title {
            font-size: 28px;
            font-weight: 800;
            color: #2d3748;
            margin-bottom: 12px;
            letter-spacing: -0.5px;
        }

        .subtitle {
            font-size: 16px;
            color: #718096;
            margin-bottom: 40px;
            line-height: 1.5;
            font-weight: 500;
        }

        .learning-styles {
            display: flex;
            flex-direction: column;
            gap: 16px;
            margin-bottom: 32px;
        }

        .separator {
          display: block;
          width: 60%;
          margin: 1rem auto;
          height: 2px;
          background: #e2e8f0;
          border-radius: 5px;
        }

        .footer-text {
            margin-top: 20px;
            font-size: 12px;
            color: #a0aec0;
            font-weight: 500;
        }

        /* Responsive Design */
        @media (max-width: 480px) {
            .container {
                padding: 32px 24px;
                border-radius: 24px;
            }
            
            .title {
                font-size: 24px;
            }
        }
</style>
