import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Plus, Minus } from 'lucide-react';
import { GameConfig, GameSession, Player } from '../types';
import { saveGameSession } from '../utils/sessionStorage';

interface SetupPageProps {
  onStartGame: (session: GameSession) => void;
}

export const SetupPage: React.FC<SetupPageProps> = ({ onStartGame }) => {
  const [players, setPlayers] = useState<string[]>(['', '']);
  const [buyInAmount, setBuyInAmount] = useState<string>('500');
  const [chipsPerBuyIn, setChipsPerBuyIn] = useState<string>('1000');

  const addPlayer = () => {
    setPlayers([...players, '']);
  };

  const removePlayer = (index: number) => {
    if (players.length > 2) {
      setPlayers(players.filter((_, i) => i !== index));
    }
  };

  const updatePlayer = (index: number, name: string) => {
    const updatedPlayers = [...players];
    updatedPlayers[index] = name;
    setPlayers(updatedPlayers);
  };

  const validateAndStartGame = () => {
    const playerNames = players.filter(name => name.trim() !== '');
    
    if (playerNames.length < 2) {
      alert('Please add at least 2 players');
      return;
    }

    const duplicateNames = playerNames.filter((name, index) => 
      playerNames.indexOf(name) !== index
    );
    
    if (duplicateNames.length > 0) {
      alert('Player names must be unique');
      return;
    }

    const buyInValue = parseFloat(buyInAmount);
    const chipValue = parseFloat(chipsPerBuyIn);

    if (isNaN(buyInValue) || buyInValue <= 0) {
      alert('Buy-in amount must be a positive number');
      return;
    }

    if (isNaN(chipValue) || chipValue <= 0) {
      alert('Chips per buy-in must be a positive number');
      return;
    }

    const config: GameConfig = {
      buyInAmount: buyInValue,
      chipsPerBuyIn: chipValue,
      chipToMoneyRatio: buyInValue / chipValue
    };

    const gameSession: GameSession = {
      id: Date.now().toString(),
      players: playerNames.map(name => ({
        id: Date.now().toString() + Math.random(),
        name,
        buyIns: [],
        totalInvested: 0
      })),
      config,
      startTime: Date.now(),
      isActive: true
    };

    saveGameSession(gameSession);
    onStartGame(gameSession);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">Poker Buy-in Tracker</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Players
            </label>
            {players.map((player, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <Input
                  placeholder={`Player ${index + 1} name`}
                  value={player}
                  onChange={(e) => updatePlayer(index, e.target.value)}
                  className="flex-1"
                />
                {players.length > 2 && (
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => removePlayer(index)}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button
              variant="outline"
              onClick={addPlayer}
              className="w-full"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Player
            </Button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Buy-in Amount (₹)
            </label>
            <Input
              type="number"
              placeholder="500"
              value={buyInAmount}
              onChange={(e) => setBuyInAmount(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Chips per Buy-in
            </label>
            <Input
              type="number"
              placeholder="1000"
              value={chipsPerBuyIn}
              onChange={(e) => setChipsPerBuyIn(e.target.value)}
            />
          </div>

          {buyInAmount && chipsPerBuyIn && (
            <div className="text-sm text-gray-600 bg-gray-100 p-2 rounded">
              1 chip = ₹{(parseFloat(buyInAmount) / parseFloat(chipsPerBuyIn)).toFixed(2)}
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button onClick={validateAndStartGame} className="w-full">
            Start Game
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};