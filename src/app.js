const onxrloaded = () => {
  XR8.XrController.configure({
    imageTargetData: [
      require('../image-targets/ive.json'),
      require('../image-targets/spiderman.json'),
    ],
  })
  XR8.addCameraPipelineModule(LandingPage.pipelineModule())

  // 카메라/엔진이 준비되는 동안 "로딩 중" 화면을 보여준다.
  // 카메라 파이프라인이 시작될 때(onStart) 표시하고, 준비되면 숨긴다.
  XR8.addCameraPipelineModule({
    name: 'loading-screen',
    onStart: () => {
      const el = document.getElementById('loading-overlay')
      if (!el) return
      el.style.display = 'flex'
      // 준비 완료 시 숨김(여러 경로 대비) + 안전장치(최대 8초)
      const hide = () => { el.style.display = 'none' }
      window.addEventListener('realityready', hide, {once: true})
      setTimeout(hide, 8000)
    },
  })
}
window.XR8 ? onxrloaded() : window.addEventListener('xrloaded', onxrloaded)
