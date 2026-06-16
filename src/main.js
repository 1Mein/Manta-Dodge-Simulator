import { createApp } from 'vue'
import { inject } from '@vercel/analytics'
import App from './App.vue'
import './style.css'
import { engine, startGameLoop } from './game/engineInstance.js'
import { initGameBindings } from './game/initGameBindings.js'

// Initialize Vercel Analytics
inject()

initGameBindings(engine)
startGameLoop()

createApp(App).mount('#app')
