import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Heart, Moon, Leaf } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 text-balance">
            Try the ForMeditators app for free
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 text-pretty">Be calm, be relaxed, sleep better</p>

          {/* Email Capture Form */}
          <div className="max-w-md mx-auto mb-8">
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 h-12 text-lg border-2 border-blue-200 focus:border-blue-400 rounded-xl shadow-sm"
              />
              <Button
                size="lg"
                className="h-12 px-8 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Start your journey
              </Button>
            </div>
          </div>

          <Button variant="ghost" className="text-gray-500 hover:text-gray-700 underline underline-offset-4">
            Already have an account
          </Button>
        </div>
      </div>

      {/* Three Benefits Section */}
      <div className="container mx-auto px-4 pb-16 md:pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Stress Less */}
            <Card className="p-8 text-center bg-white/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 rounded-2xl">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Stress Less</h3>
              <p className="text-gray-600 leading-relaxed text-pretty">
                Guided meditations and breathing exercises to reduce daily stress
              </p>
            </Card>

            {/* Sleep More */}
            <Card className="p-8 text-center bg-white/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 rounded-2xl">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <Moon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Sleep More</h3>
              <p className="text-gray-600 leading-relaxed text-pretty">
                Bedtime stories and sleep meditations for better rest
              </p>
            </Card>

            {/* Live Mindfully */}
            <Card className="p-8 text-center bg-white/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 rounded-2xl">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Live Mindfully</h3>
              <p className="text-gray-600 leading-relaxed text-pretty">
                Daily mindfulness reminders and awareness practices
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
