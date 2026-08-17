const images = [
  "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80",
];

export function GalleryPage() {
  return (
    <section className="container-shell py-12">
      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">Brand journal</p>
      <h1 className="mt-3 font-serif text-5xl font-semibold">Gallery</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-charcoal/70">An editorial gallery structure for events, exhibitions, company activities, and product photography.</p>
      <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {images.map((image, index) => (
          <button key={image} className="mb-5 block w-full overflow-hidden rounded-xl border border-forest-900/10 bg-white text-left shadow-sm">
            <img src={image} alt={`AfrOganiks gallery item ${index + 1}`} className="w-full object-cover" />
            <span className="block p-4 text-sm font-extrabold">Brand moment {index + 1}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
