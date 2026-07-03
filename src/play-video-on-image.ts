import * as ecs from '@8thwall/ecs'

// 이미지 타겟을 인식하면 영상 재생, 사라지면 정지. (브라우저 기본 동작)
// 오디오는 브라우저 정책에 맡긴다(강제로 켜지 않음).
// 카메라/엔진 준비가 끝나면(realityready) 로딩 오버레이를 숨긴다.
ecs.registerComponent({
  name: 'Play Video On Image',
  schema: {
    videoPlayer: ecs.eid,
    imageTargetName: ecs.string,
  },
  schemaDefaults: {
    imageTargetName: '',
  },
  stateMachine: ({world, eid, schemaAttribute}) => {
    const hideLoading = () => {
      const el = document.getElementById('loading-overlay')
      if (el) el.style.display = 'none'
    }

    ecs.defineState('default')
      .initial()
      .listen(world.events.globalId, 'realityready', hideLoading)
      .listen(world.events.globalId, 'reality.imagefound', (e) => {
        const {name} = e.data as any
        const {imageTargetName, videoPlayer} = schemaAttribute.get(eid)
        if (name !== imageTargetName) return
        ecs.VideoControls.mutate(world, videoPlayer, (c) => { c.paused = false })
      })
      .listen(world.events.globalId, 'reality.imagelost', (e) => {
        const {name} = e.data as any
        const {imageTargetName, videoPlayer} = schemaAttribute.get(eid)
        if (name !== imageTargetName) return
        ecs.VideoControls.mutate(world, videoPlayer, (c) => { c.paused = true })
      })
  },
})
