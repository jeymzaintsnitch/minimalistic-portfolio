const imageDirectory = `${import.meta.env.BASE_URL}assets/wishlist/`

export function WishlistPhoto({ file, alt, maxWidth, maxHeight }) {
  const path = file.split('/').map(encodeURIComponent).join('/')

  return (
    <figure className="content-image" style={{ maxWidth }}>
      <img
        src={`${imageDirectory}${path}`}
        alt={alt}
        loading="lazy"
        style={maxHeight ? { width: 'auto', maxWidth: '100%', maxHeight } : undefined}
      />
    </figure>
  )
}

export function WishlistBody() {
  return (
    <>
      <h2>Listahan ng mga wishlist q (lol) </h2>
      <p>Pref ko sana is LCD huhu (sira cp) pero kung di kaya yung battery nalang :) </p>

      <ol style={{ listStyle: 'decimal', paddingInlineStart: '1.5rem' }}>
        <li style={{ marginBlockEnd: '1rem' }}>
          Samsung Galaxy A06 5G LCD
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 225px))',
            gap: '0.25rem',
            alignItems: 'start',
          }}>
            <WishlistPhoto
              file="shopee_1.jpg"
              alt="Shopee listing for a Samsung Galaxy A06 5G LCD"
              maxWidth={270}
            maxHeight={270}
            />
            <WishlistPhoto
              file="shopee_1.2.jpg"
              alt="Second Shopee photo for the Samsung Galaxy A06 5G LCD"
              maxWidth={270}
            maxHeight={270}
            />
          </div>
          <p>Option 1 : A06 5G NO FRAME(AAA)</p>
          <p>Option 2 : A06 5G NO FRAME(ORIG) ₱502 kung kaya huhu😭😭</p>
          <p>
            Link: <strong><a href="https://s.shopee.ph/5fqt0LdykS" target="_blank" rel="noopener noreferrer">Samsung A06 5G LCD</a></strong>
          </p>
        </li>
        <li>
          Redmi 13C Battery (2nd option)
          <WishlistPhoto
            file="shopee_2.jpg"
            alt="Shopee listing for a Redmi 13C battery"
            maxWidth={300}
            maxHeight={270}
          />
          <p>
            Link: <strong><a href="https://s.shopee.ph/5fqt01MccU" target="_blank" rel="noopener noreferrer">GSM Redmi 13C Battery</a></strong>
          </p>
        </li>
      </ol>

      <h2>LAST OPTION PINDUODUO</h2>
      <ol start={3} style={{ listStyle: 'decimal', paddingInlineStart: '1.5rem' }}>
        <li>
          SmailWolf M3 Pro White Mouse
           <WishlistPhoto
            file="shopee_3.jpg"
            alt="SmailWolf M3 Pro White Mouse"
            maxWidth={350}
            maxHeight={300}
          />
          <p>
            Link: <strong><a href="https://mobile.yangkeduo.com/goods2.html?ps=J2TCH11Eqs" target="_blank" rel="noopener noreferrer">SmailWolf M3 Pro White Mouse</a></strong>
          </p>
        </li>
      </ol>
    </>
  )
}
