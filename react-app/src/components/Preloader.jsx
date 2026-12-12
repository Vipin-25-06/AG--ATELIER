import { useEffect, useState } from 'react'

function Preloader() {
  const [skipLoader] = useState(() => {
    try {
      return Boolean(sessionStorage.getItem('ag-atelier-loader-seen'))
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      sessionStorage.setItem('ag-atelier-loader-seen', 'true')
    } catch {
      // Keep the initial loader behavior if sessionStorage is unavailable.
    }
  }, [])

  if (skipLoader) {
    return null
  }

  return (
    <div
      className="site-preloader"
      id="site-preloader"
      aria-label="Loading AG ATELIER"
    >
      <div className="preloader-brand">AG ATELIER</div>
      <div className="preloader-progress-track">
        <div className="preloader-progress-bar"></div>
      </div>
      <div className="preloader-percentage">Loading Website: </div>
    </div>
  )
}

export default Preloader
