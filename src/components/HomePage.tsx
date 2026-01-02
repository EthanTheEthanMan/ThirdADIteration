import React from 'react';
import { useGame } from './GameContext';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { BarChart3, Clock, HelpCircle, Trophy, Settings, Heart, LogOut, AlertCircle, Shield, ShoppingCart, List, Timer, Lightbulb } from 'lucide-react';
import { signOut } from '../utils/supabase/client';

interface HomePageProps {
  isDemoMode?: boolean;
  onShowAdmin?: () => void;
  onExitToLogin?: () => void;
}

export function HomePage({ isDemoMode = false, onShowAdmin, onExitToLogin }: HomePageProps) {
  const { state, dispatch } = useGame();
  const { settings, gameHistory } = state;

  const handleStartGame = () => {
    dispatch({ type: 'START_GAME' });
  };

  const updateSettings = (key: keyof typeof settings, value: any) => {
    dispatch({ type: 'UPDATE_SETTINGS', settings: { [key]: value } });
  };

  const averageAccuracy = gameHistory.length > 0 
    ? Math.round(gameHistory.reduce((sum, game) => sum + game.accuracy, 0) / gameHistory.length)
    : 0;

  const handleLogout = async () => {
    try {
      await signOut();
      window.location.reload();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {isDemoMode && (
          <div className="mb-4 md:mb-6 p-4 md:p-6 bg-purple-100 border-2 md:border-4 border-purple-300 rounded-xl md:rounded-2xl flex items-start md:items-center gap-3 md:gap-4">
            <AlertCircle className="h-6 w-6 md:h-8 md:w-8 text-purple-700 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-purple-900 text-base md:text-xl font-semibold">
                <strong>Playing Without Signing In:</strong> Your progress won't be saved. Create an account to save your history!
              </p>
            </div>
          </div>
        )}
        {!isDemoMode && (
          <div className="flex flex-col sm:flex-row justify-end gap-2 md:gap-3 mb-4">
            {onShowAdmin && (
              <Button
                onClick={onShowAdmin}
                variant="outline"
                className="flex items-center justify-center gap-2 border-2 md:border-4 border-purple-300 text-purple-700 hover:bg-purple-50 px-4 md:px-6 py-3 md:py-6 text-base md:text-xl rounded-lg md:rounded-xl"
              >
                <Shield className="h-5 w-5 md:h-6 md:w-6" />
                <span className="hidden sm:inline">Admin Dashboard</span>
                <span className="sm:hidden">Admin</span>
              </Button>
            )}
            <Button
              onClick={handleLogout}
              variant="outline"
              className="flex items-center justify-center gap-2 border-2 md:border-4 border-gray-300 hover:bg-gray-50 px-4 md:px-6 py-3 md:py-6 text-base md:text-xl rounded-lg md:rounded-xl"
            >
              <LogOut className="h-5 w-5 md:h-6 md:w-6" />
              Sign Out
            </Button>
          </div>
        )}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-blue-800 text-3xl md:text-6xl font-bold mb-4 md:mb-6">Memory Shopping Game</h1>
          <p className="text-gray-700 text-lg md:text-2xl mb-4 px-4">
            Exercise your memory by remembering and finding items in the store
          </p>
        </div>

        <div className="grid gap-6 md:gap-10 lg:grid-cols-2">
          {/* Game Settings */}
          <Card className="p-6 md:p-10 bg-gradient-to-br from-blue-50 to-blue-100 border-2 md:border-4 border-blue-300 shadow-2xl rounded-2xl md:rounded-3xl">
            <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
              <Settings className="h-10 w-10 md:h-16 md:w-16 text-blue-600" />
              <h2 className="text-blue-800 text-2xl md:text-4xl font-bold">Game Settings</h2>
            </div>

            <div className="space-y-6 md:space-y-8">
              <div className="bg-white rounded-xl md:rounded-2xl p-5 md:p-8 border-2 md:border-4 border-green-300 shadow-lg">
                <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                  <List className="h-8 w-8 md:h-12 md:w-12 text-green-600" />
                  <Label className="text-green-800 text-lg md:text-2xl font-semibold">
                    Shopping List Size: {settings.listLength} items
                  </Label>
                </div>
                <Slider
                  value={[settings.listLength]}
                  onValueChange={([value]) => updateSettings('listLength', value)}
                  min={3}
                  max={10}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-gray-600 mt-3 md:mt-4 text-sm md:text-xl">
                  <span>3 items</span>
                  <span>10 items</span>
                </div>
              </div>

              <div className="bg-white rounded-xl md:rounded-2xl p-5 md:p-8 border-2 md:border-4 border-purple-300 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 md:gap-4">
                    <Timer className="h-8 w-8 md:h-12 md:w-12 text-purple-600" />
                    <div>
                      <Label className="text-purple-800 text-lg md:text-2xl font-semibold block">Timer</Label>
                      <p className="text-gray-600 text-sm md:text-xl">Time limit for shopping</p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.timerEnabled}
                    onCheckedChange={(checked) => updateSettings('timerEnabled', checked)}
                    className="scale-125 md:scale-150"
                  />
                </div>
              </div>

              {settings.timerEnabled && (
                <div className="bg-purple-50 rounded-xl md:rounded-2xl p-5 md:p-8 border-2 md:border-4 border-purple-200 mt-4">
                  <Label className="text-purple-800 text-lg md:text-2xl font-semibold mb-4 md:mb-6 block">
                    Time Limit: {settings.timerMinutes} minutes
                  </Label>
                  <Slider
                    value={[settings.timerMinutes]}
                    onValueChange={([value]) => updateSettings('timerMinutes', value)}
                    min={1}
                    max={10}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-gray-600 mt-3 md:mt-4 text-sm md:text-xl">
                    <span>1 minute</span>
                    <span>10 minutes</span>
                  </div>
                </div>
              )}

              <div className="bg-white rounded-xl md:rounded-2xl p-5 md:p-8 border-2 md:border-4 border-yellow-300 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 md:gap-4">
                    <Lightbulb className="h-8 w-8 md:h-12 md:w-12 text-yellow-600" />
                    <div>
                      <Label className="text-yellow-800 text-lg md:text-2xl font-semibold block">Hints</Label>
                      <p className="text-gray-600 text-sm md:text-xl">Get help during the game</p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.hintsEnabled}
                    onCheckedChange={(checked) => updateSettings('hintsEnabled', checked)}
                    className="scale-125 md:scale-150"
                  />
                </div>
              </div>

              {settings.hintsEnabled && (
                <div className="bg-yellow-50 rounded-xl md:rounded-2xl p-5 md:p-8 border-2 md:border-4 border-yellow-200 mt-4">
                  <Label className="text-yellow-800 text-lg md:text-2xl font-semibold mb-4 md:mb-6 block">
                    Maximum Hints: {settings.maxHints}
                  </Label>
                  <Slider
                    value={[settings.maxHints]}
                    onValueChange={([value]) => updateSettings('maxHints', value)}
                    min={1}
                    max={5}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-gray-600 mt-3 md:mt-4 text-sm md:text-xl">
                    <span>1 hint</span>
                    <span>5 hints</span>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Game History */}
          <Card className="p-6 md:p-10 bg-gradient-to-br from-amber-50 to-orange-100 border-2 md:border-4 border-orange-300 shadow-2xl rounded-2xl md:rounded-3xl">
            <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
              <Trophy className="h-10 w-10 md:h-16 md:w-16 text-yellow-600" />
              <h2 className="text-orange-800 text-2xl md:text-4xl font-bold">Your Progress</h2>
            </div>

            {gameHistory.length > 0 ? (
              <div className="space-y-6 md:space-y-8">
                <div className="text-center bg-white rounded-xl md:rounded-2xl p-6 md:p-10 border-2 md:border-4 border-green-300 shadow-lg">
                  <div className="text-green-600 text-5xl md:text-6xl font-bold mb-3 md:mb-4">{averageAccuracy}%</div>
                  <p className="text-gray-700 text-lg md:text-2xl font-semibold">Average Accuracy</p>
                </div>

                <div className="grid grid-cols-2 gap-4 md:gap-6">
                  <div className="text-center p-5 md:p-8 bg-white rounded-xl md:rounded-2xl border-2 md:border-4 border-blue-300 shadow-lg">
                    <div className="text-blue-600 text-3xl md:text-5xl font-bold">{gameHistory.length}</div>
                    <p className="text-gray-600 text-sm md:text-xl font-semibold mt-2">Games Played</p>
                  </div>
                  <div className="text-center p-5 md:p-8 bg-white rounded-xl md:rounded-2xl border-2 md:border-4 border-green-300 shadow-lg">
                    <div className="text-green-600 text-3xl md:text-5xl font-bold">
                      {gameHistory.filter(g => g.accuracy >= 80).length}
                    </div>
                    <p className="text-gray-600 text-sm md:text-xl font-semibold mt-2">Great Scores (80%+)</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl md:rounded-2xl p-5 md:p-8 border-2 md:border-4 border-gray-300 shadow-lg">
                  <h3 className="mb-4 md:mb-6 text-gray-800 text-xl md:text-3xl font-bold">Recent Games</h3>
                  <div className="space-y-3 md:space-y-4">
                    {gameHistory.slice(-3).reverse().map((game, index) => (
                      <div key={index} className="flex justify-between items-center p-4 md:p-6 bg-gray-50 rounded-lg md:rounded-xl border-2 md:border-3 border-gray-200">
                        <div className="flex items-center gap-2 md:gap-4">
                          <Badge 
                            variant={game.accuracy >= 80 ? "default" : "secondary"}
                            className="text-lg md:text-2xl px-3 md:px-5 py-1 md:py-2 font-bold"
                          >
                            {game.accuracy}%
                          </Badge>
                          <span className="text-gray-700 text-base md:text-xl font-semibold">
                            {game.itemsCorrect}/{game.itemsTotal} items
                          </span>
                        </div>
                        <div className="text-gray-600 text-base md:text-xl font-semibold">
                          {Math.round(game.timeTaken)}s
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 md:py-16 bg-white rounded-xl md:rounded-2xl border-2 md:border-4 border-gray-300 shadow-lg">
                <BarChart3 className="h-16 w-16 md:h-24 md:w-24 text-gray-300 mx-auto mb-6 md:mb-8" />
                <p className="text-gray-600 text-lg md:text-2xl font-semibold mb-3 md:mb-4">No games played yet</p>
                <p className="text-gray-500 text-base md:text-xl px-4">
                  Start your first game to see your progress here
                </p>
              </div>
            )}
          </Card>
        </div>

        {/* Start Game Button */}
        <div className="text-center mt-10 md:mt-16">
          <Button
            onClick={handleStartGame}
            size="lg"
            className="w-full sm:w-auto px-12 md:px-20 py-8 md:py-12 text-2xl md:text-3xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-2xl md:rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-200 border-2 md:border-4 border-green-400 font-bold"
          >
            <ShoppingCart className="h-8 w-8 md:h-10 md:w-10 mr-2 md:mr-3" />
            Start New Game
          </Button>
        </div>
      </div>
    </div>
  );
}