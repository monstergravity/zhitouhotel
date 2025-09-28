export function CreatorEarnings() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container max-w-screen-2xl px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Earning has never been easier</h2>
          <p className="text-2xl text-muted-foreground max-w-3xl mx-auto">
            Just create photos and videos for brands by booking jobs on ShortAds and get paid super fast via PayPal.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Main Stats - Primary colored card */}
          <div className="lg:col-span-1">
            <div className="bg-primary text-white p-8 rounded-3xl h-full flex flex-col justify-center relative overflow-hidden">
              <div className="text-6xl font-bold mb-2">20,000+</div>
              <div className="text-2xl mb-6">brands and agencies</div>
              
              {/* Connected bubbles */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-sm">🎧</span>
                  </div>
                  <div className="text-base">Create</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-sm">💄</span>
                  </div>
                  <div className="text-base">Earn money</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-sm">🎯</span>
                  </div>
                  <div className="text-base">Free products</div>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Stats */}
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-3xl text-center">
              <div className="text-6xl font-bold text-gray-800 mb-2">500K</div>
              <div className="text-xl text-gray-600">
                products <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-sm">sent out</span>
              </div>
            </div>
            <div className="bg-gray-50 p-6 rounded-3xl text-center">
              <div className="text-6xl font-bold text-gray-800 mb-2">$10M</div>
              <div className="text-xl text-gray-600">
                paid out to <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-sm">creators</span>
              </div>
            </div>
          </div>
        </div>

        {/* Earning Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gray-50 p-6 rounded-3xl relative">
            <div className="text-base text-blue-500 mb-2">Earn from</div>
            <div className="text-4xl font-bold text-gray-800 mb-1">$100+</div>
            <div className="text-lg text-gray-600">per social post</div>
            <div className="absolute left-0 top-0 w-16 h-16 bg-gray-200 rounded-full -translate-x-8 -translate-y-8 opacity-50"></div>
          </div>
          <div className="bg-blue-500 text-white p-6 rounded-3xl relative">
            <div className="text-base text-blue-200 mb-2">Earn from</div>
            <div className="text-4xl font-bold mb-1">$60+</div>
            <div className="text-lg text-blue-100">per video</div>
            <div className="absolute left-0 top-0 w-16 h-16 bg-white/20 rounded-full -translate-x-8 -translate-y-8 opacity-50"></div>
          </div>
          <div className="bg-blue-500 text-white p-6 rounded-3xl relative">
            <div className="text-base text-blue-200 mb-2">Earn from</div>
            <div className="text-4xl font-bold mb-1">$15+</div>
            <div className="text-lg text-blue-100">per image</div>
            <div className="absolute right-0 top-0 w-16 h-16 bg-white/20 rounded-full translate-x-8 -translate-y-8 opacity-50"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

