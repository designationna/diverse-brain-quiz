<template>
    <div class="container">
        <div class="brain-icon">
            🧠
        </div>
        
        <h1 class="title">Pick your learning Style</h1>
        <p class="subtitle">Wähle deinen bevorzugten Lernstil aus</p>
        
        <div class="learning-styles">
            <button class="style-button" @click="setLearningStyle('visual')">
                visual
            </button>
            <button class="style-button" @click="setLearningStyle('auditory')">
                auditory
            </button>
            <button class="style-button" @click="setLearningStyle('verbal')">
                verbal
            </button>

            <span class="separator"></span>

            <div class="style-button mixed-mode">
                Mixed Mode
            </div>
        </div>
        
        <p class="footer-text">Teil der "The Diverse Brain" Ausstellung</p>
    </div>
</template>

<script setup lang="ts">
import { useLearningStyle } from "~/composables/useLearningStyle";

const styles = ["visual", "auditory", "verbal", "mixed"];
const { setLearningStyle } = useLearningStyle();
</script>

<style lang="css" scoped>
        .container {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            border-radius: 32px;
            padding: 48px 40px;
            margin: 1.5em;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
            max-width: 420px;
            width: 100%;
            position: relative;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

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

        .style-button {
            background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
            border: 2px solid #e2e8f0;
            border-radius: 20px;
            padding: 20px 24px;
            font-size: 18px;
            font-weight: 600;
            color: #4a5568;
            cursor: pointer;
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
            min-height: 70px;
            display: flex;
            align-items: center;
            justify-content: center;
            text-transform: capitalize;
        }

        .style-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 30px rgba(102, 126, 234, 0.2);
            border-color: #667eea;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }

        .style-button:active {
            transform: translateY(0);
        }

        .style-button::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
            transition: left 0.5s;
        }

        .style-button:hover::before {
            left: 100%;
        }

        .separator {
          display: block;
          width: 60%;
          margin: 1rem auto;
          height: 2px;
          background: #e2e8f0;
          border-radius: 5px;
        }

        .mixed-mode {
            background: linear-gradient(135deg, #9be890 0%, #edc233 100%);
            border-color: #a9c700;
            color: white;
        }

        .style-button.mixed-mode:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 30px rgba(102, 126, 234, 0.2);
            background: linear-gradient(135deg, #d5a403 0%, #e8ed3f 100%);
            border-color: #4f8943;
            color: white;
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
            
            .style-button {
                padding: 18px 20px;
                font-size: 16px;
                min-height: 60px;
            }
        }

        /* Touch feedback */
        .style-button:focus {
            outline: none;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.3);
        }
</style>
