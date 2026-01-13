export default function Loading() {
    return (
      <div className="flex min-h-screen bg-neutral-100">
        <div className="hidden lg:flex lg:w-1/4 xl:w-1/3 h-screen sticky top-0">
          <div className="flex-1 p-8 rounded-r-xl bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse">
            <div className="flex items-center gap-2 mb-16">
              <div className="w-8 h-8 bg-gray-400 rounded-lg"></div>
              <div className="h-6 w-24 bg-gray-400 rounded"></div>
            </div>
          </div>
        </div>
        
        <div className="flex-1 p-6 lg:p-8">
          <div className="max-w-md mx-auto">
            <div className="h-64 bg-gray-200 rounded-lg animate-pulse"></div>
          </div>
        </div>
      </div>
    )
  }