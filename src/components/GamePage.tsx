import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Plus, Minus } from 'lucide-react';
import { GameSession, BuyIn } from '../types';
import { updateGameSession } from '../utils/sessionStorage';

interface GamePageProps {
  session: GameSession;
  onSessionUpdate: (session: GameSession) => void;
  onFinishGame: () => void;
}

export const GamePage: React.FC<GamePageProps> = ({ 
  session, 
  onSessionUpdate, 
  onFinishGame 
}) => {
  const addBuyIn = (playerId: string) => {
    const newBuyIn: BuyIn = {
      id: Date.now().toString() + Math.random(),
      playerId,
      timestamp: Date.now(),
      amount: session.config.buyInAmount,
      chipValue: session.config.chipsPerBuyIn
    };

    updateGameSession((currentSession) => {
      const updatedSession = { ...currentSession };
      const playerIndex = updatedSession.players.findIndex(p => p.id === playerId);
      
      if (playerIndex !== -1) {
        updatedSession.players[playerIndex].buyIns.push(newBuyIn);
        updatedSession.players[playerIndex].totalInvested += newBuyIn.amount;
      }
      
      return updatedSession;
    });

    const updatedSession = session;
    const playerIndex = updatedSession.players.findIndex(p => p.id === playerId);
    if (playerIndex !== -1) {
      updatedSession.players[playerIndex].buyIns.push(newBuyIn);
      updatedSession.players[playerIndex].totalInvested += newBuyIn.amount;
      onSessionUpdate({ ...updatedSession });
    }
  };

  const subtractBuyIn = (playerId: string) => {
    updateGameSession((currentSession) => {
      const updatedSession = { ...currentSession };
      const playerIndex = updatedSession.players.findIndex(p => p.id === playerId);
      
      if (playerIndex !== -1 && updatedSession.players[playerIndex].buyIns.length > 0) {
        const removedBuyIn = updatedSession.players[playerIndex].buyIns.pop();
        if (removedBuyIn) {
          updatedSession.players[playerIndex].totalInvested -= removedBuyIn.amount;
        }
      }
      
      return updatedSession;
    });

    const updatedSession = { ...session };
    const playerIndex = updatedSession.players.findIndex(p => p.id === playerId);
    if (playerIndex !== -1 && updatedSession.players[playerIndex].buyIns.length > 0) {
      const removedBuyIn = updatedSession.players[playerIndex].buyIns.pop();
      if (removedBuyIn) {
        updatedSession.players[playerIndex].totalInvested -= removedBuyIn.amount;
        onSessionUpdate(updatedSession);
      }
    }
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  const getRecentBuyIns = () => {
    const allBuyIns = session.players.flatMap(player => 
      player.buyIns.map(buyIn => ({
        ...buyIn,
        playerName: player.name
      }))
    );
    
    return allBuyIns
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 5);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-center mb-2">Poker Game In Progress</h1>
          <div className="text-center text-gray-600">
            <div>Buy-in: ₹{session.config.buyInAmount} = {session.config.chipsPerBuyIn} chips</div>
            <div>1 chip = ₹{session.config.chipToMoneyRatio.toFixed(2)}</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>Players</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {session.players.map(player => (
                  <div key={player.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <div>
                      <div className="font-medium">{player.name}</div>
                      <div className="text-sm text-gray-600">
                        {player.buyIns.length} buy-ins • ₹{player.totalInvested}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        onClick={() => subtractBuyIn(player.id)}
                        variant="outline"
                        size="sm"
                        disabled={player.buyIns.length === 0}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <Button onClick={() => addBuyIn(player.id)}>
                        <Plus className="h-4 w-4 mr-1" />
                        Buy-in
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {getRecentBuyIns().length === 0 ? (
                  <div className="text-gray-500 text-center py-4">
                    No buy-ins yet
                  </div>
                ) : (
                  getRecentBuyIns().map(buyIn => (
                    <div key={buyIn.id} className="text-sm">
                      <span className="font-medium">{buyIn.playerName}</span> bought in for ₹{buyIn.amount}
                      <span className="text-gray-500 ml-2">
                        {formatTime(buyIn.timestamp)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button onClick={onFinishGame} variant="destructive" size="lg">
            Finish Game & Calculate Settlement
          </Button>
        </div>
      </div>
    </div>
  );
};