export default function MoveYourWay() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-white p-6">
      <motion.h1
        className="text-4xl font-bold text-center text-blue-700 mb-8"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        📱 App Design: MoveYourWay
      </motion.h1>

      {/* Purpose */}
      <Card className="mb-6 shadow-xl rounded-2xl bg-green-600 text-white">
        <CardContent className="p-6">
          <h2 className="text-2xl font-semibold mb-3">🌟 Purpose</h2>
          <ul className="space-y-2 text-lg">
            <li>• Make movement fun for everyone.</li>
            <li>• Promote health, confidence, and enjoyment.</li>
            <li>• Cater for all fitness levels.</li>
          </ul>
        </CardContent>
      </Card>

      {/* Features */}
      <Card className="mb-6 shadow-xl rounded-2xl bg-orange-600 text-white">
        <CardContent className="p-6">
          <h2 className="text-2xl font-semibold mb-3">🏃 Features</h2>
          <ul className="space-y-2 text-lg">
            <li>
              • <b>Personalised plans</b> – beginner → advanced.
            </li>
            <li>
              • <b>Inclusive workouts</b> – seated, dance, yoga, walking.
            </li>
            <li>
              • <b>Positive messages</b> – “Every step counts!”
            </li>
            <li>
              • <b>Daily challenges</b> – fun, quick activities.
            </li>
            <li>
              • <b>Streaks & badges</b> – rewards for consistency.
            </li>
            <li>
              • <b>Share to social media</b> – TikTok/Instagram with
              #MoveYourWay.
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Example */}
      <Card className="mb-6 shadow-xl rounded-2xl bg-purple-700 text-white">
        <CardContent className="p-6">
          <h2 className="text-2xl font-semibold mb-3">🎉 Fun Example</h2>
          <p className="text-lg mb-2">
            🔔 Morning reminder: “Move in a way that makes you smile!”
          </p>
          <p className="text-lg mb-2">
            ⭐ Challenge: Dance to your fav song for 3 minutes.
          </p>
          <p className="text-lg">🏅 Badge unlocked: Joyful Mover!</p>
        </CardContent>
      </Card>

      {/* Why it works */}
      <Card className="mb-6 shadow-xl rounded-2xl bg-amber-600 text-white">
        <CardContent className="p-6">
          <h2 className="text-2xl font-semibold mb-3">👉 Why it works</h2>
          <ul className="space-y-2 text-lg">
            <li>• Encourages all ages and abilities.</li>
            <li>• Focuses on fun, not pressure.</li>
            <li>• Builds a positive online community.</li>
          </ul>
        </CardContent>
      </Card>

      <div className="flex justify-center mt-8">
        <Button className="px-6 py-3 text-lg rounded-2xl shadow-lg">
          Download App
        </Button>
      </div>
    </div>
  );
}
