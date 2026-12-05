import { useSearchParams } from 'react-router'
import { useEffect, useRef } from 'react'
const photos = [
  { id: '1', imageId: 237, alt: 'Chú chó con lông đen' },
  { id: '2', imageId: 10, alt: 'Hàng cây bên bờ nước' },
  { id: '3', imageId: 0, alt: 'Máy tính xách tay trên bàn' },
]

export default function PhotoGalleryLayout() {
    const [searchParams, setSearchParams] = useSearchParams()
    const selectedPhotoId = searchParams.get('photoId')
const selectedPhoto = photos.find((photo) => photo.id === selectedPhotoId)
const dialogRef = useRef(null)
const dialogTitleRef = useRef(null)
const galleryTitleRef = useRef(null)
const openerRef = useRef(null)

useEffect(() => {
  const dialog = dialogRef.current

  if (selectedPhoto && !dialog.open) {
    dialog.showModal()
    dialogTitleRef.current.focus()
  } else if (!selectedPhoto && dialog.open) {
    dialog.close()
  }
}, [selectedPhoto])

function handleClose() {
if (dialogRef.current.open) return

const focusTarget = openerRef.current ?? galleryTitleRef.current
focusTarget.focus()
openerRef.current = null

if (!selectedPhoto) return
  const nextParams = new URLSearchParams(searchParams)
  nextParams.delete('photoId')
  setSearchParams(nextParams, { replace: true })
}

function selectPhoto(photoId) {
  const nextParams = new URLSearchParams(searchParams)
  nextParams.set('photoId', photoId)
  setSearchParams(nextParams)
}
  return (
    <main>
      <h1 ref={galleryTitleRef} tabIndex={-1}>Thư viện ảnh</h1>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
       {photos.map((photo) => (
  <button
    key={photo.id}
    type="button"
   onClick={(event) => {
  openerRef.current = event.currentTarget
  selectPhoto(photo.id)
}}
  >
    <img
      src={`https://picsum.photos/id/${photo.imageId}/240/160`}
      alt={photo.alt}
      width={240}
      height={160}
    />
  </button>
))}
      </div>
      <dialog
  ref={dialogRef}
  onClose={handleClose}
  aria-labelledby="photo-dialog-title"
>
<h2 id="photo-dialog-title" ref={dialogTitleRef} tabIndex={-1}>Xem ảnh</h2>

  {selectedPhoto && (
    <img
      src={`https://picsum.photos/id/${selectedPhoto.imageId}/800/530`}
      alt={selectedPhoto.alt}
      style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
    />
  )}

  <form method="dialog">
    <button type="submit">Đóng</button>
  </form>
</dialog>
    </main>
  )
}