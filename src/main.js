import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import { engine, startGameLoop } from './game/engineInstance.js'
import { initGameBindings } from './game/initGameBindings.js'

initGameBindings(engine)
startGameLoop()

createApp(App).mount('#app')
