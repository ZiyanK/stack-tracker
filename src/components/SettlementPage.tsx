import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Copy, RotateCcw } from 'lucide-react';
import { GameSession, Settlement } from '../types';
import { clearGameSession } from '../utils/sessionStorage';

interface SettlementPageProps {
  session: GameSession;
  onResetGame: () => void;
}

export const SettlementPage: React.FC<SettlementPageProps> = ({ 
  session, 
  onResetGame 
}) => {
  const [remainingChips, setRemainingChips] = useState<Record<string, string>>({});
  const [settlements, setSettlements] = useState<Settlement[]>([]);
  const [showResults, setShowResults] = useState(false);

  const updateRemainingChips = (playerId: string, chips: string) => {
    setRemainingChips(prev => ({
      ...prev,
      [playerId]: chips
    }));
  };

  const calculateSettlement = () => {
    // Validate all players have chip counts entered
    const hasAllChipCounts = session.players.every(player => {
      const chips = remainingChips[player.id];
      return chips !== undefined && chips !== '' && !isNaN(parseInt(chips)) && parseInt(chips) >= 0;
    });

    if (!hasAllChipCounts) {
      alert('Please enter remaining chip count for all players (must be 0 or positive numbers)');
      return;
    }

    // Calculate total money in the game and total chips remaining
    const totalMoneyInGame = session.players.reduce((sum, player) => sum + player.totalInvested, 0);
    const totalChipsRemaining = Object.values(remainingChips).reduce((sum, chips) => sum + parseInt(chips || '0'), 0);

    // Calculate the actual value per chip based on money in the game vs chips remaining
    const actualChipValue = totalChipsRemaining > 0 ? totalMoneyInGame / totalChipsRemaining : 0;

    const playerSettlements: Settlement[] = session.players.map(player => {
      const chips = parseInt(remainingChips[player.id] || '0');
      const finalValue = chips * actualChipValue;
      const netGainLoss = finalValue - player.totalInvested;

      return {
        playerId: player.id,
        playerName: player.name,
        buyIns: player.buyIns.length,
        totalInvested: player.totalInvested,
        remainingChips: chips,
        finalValue,
        netGainLoss
      };
    });

    setSettlements(playerSettlements);
    setShowResults(true);
  };

  const generateSettlementText = () => {
    const totalMoneyInGame = session.players.reduce((sum, player) => sum + player.totalInvested, 0);
    const totalChipsRemaining = Object.values(remainingChips).reduce((sum, chips) => sum + parseInt(chips || '0'), 0);
    const actualChipValue = totalChipsRemaining > 0 ? totalMoneyInGame / totalChipsRemaining : 0;

    let text = '🎰 POKER GAME SETTLEMENT 🎰\n\n';
    text += `Game started: ${new Date(session.startTime).toLocaleString()}\n`;
    text += `Buy-in: ₹${session.config.buyInAmount} = ${session.config.chipsPerBuyIn} chips\n`;
    text += `Total money in game: ₹${totalMoneyInGame}\n`;
    text += `Total chips remaining: ${totalChipsRemaining}\n`;
    text += `Actual chip value: 1 chip = ₹${actualChipValue.toFixed(2)}\n\n`;
    
    text += 'FINAL RESULTS:\n';
    text += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n';
    
    settlements.forEach(settlement => {
      text += `${settlement.playerName}:\n`;
      text += `  Buy-ins: ${settlement.buyIns} (₹${settlement.totalInvested})\n`;
      text += `  Final chips: ${settlement.remainingChips} (₹${settlement.finalValue.toFixed(2)})\n`;
      text += `  Net: ${settlement.netGainLoss >= 0 ? '+' : ''}₹${settlement.netGainLoss.toFixed(2)}\n\n`;
    });

    return text;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateSettlementText());
    alert('Settlement copied to clipboard!');
  };

  const resetGame = () => {
    clearGameSession();
    onResetGame();
  };

  if (!showResults) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-center">Enter Remaining Chips</CardTitle>
              <div className="text-center text-sm text-gray-600 mt-2">
                <div>1 chip = ₹{session.config.chipToMoneyRatio.toFixed(2)}</div>
                <div className="font-medium text-blue-600">Enter the NUMBER OF CHIPS each player has remaining</div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {session.players.map(player => (
                  <div key={player.id} className="space-y-2">
                    <label className="block text-sm font-medium">
                      {player.name} - Remaining Chips (not money value)
                    </label>
                    <Input
                      type="number"
                      min="0"
                      step="1"
                      placeholder="Enter chip count (e.g. 1500)"
                      value={remainingChips[player.id] || ''}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value === '' || (!isNaN(parseInt(value)) && parseInt(value) >= 0)) {
                          updateRemainingChips(player.id, value);
                        }
                      }}
                      className="text-lg"
                    />
                    <div className="text-sm text-gray-600 space-y-1">
                      <div>Total invested: ₹{player.totalInvested} ({player.buyIns.length} buy-ins)</div>
                      {remainingChips[player.id] && !isNaN(parseInt(remainingChips[player.id])) && (() => {
                        const totalMoneyInGame = session.players.reduce((sum, p) => sum + p.totalInvested, 0);
                        const totalChipsEntered = Object.values(remainingChips).reduce((sum, chips) => {
                          const chipCount = parseInt(chips || '0');
                          return sum + (isNaN(chipCount) ? 0 : chipCount);
                        }, 0);
                        const actualChipValue = totalChipsEntered > 0 ? totalMoneyInGame / totalChipsEntered : session.config.chipToMoneyRatio;
                        const playerChips = parseInt(remainingChips[player.id]);
                        const estimatedValue = playerChips * actualChipValue;
                        
                        return (
                          <div className="font-medium text-blue-600">
                            {playerChips} chips ≈ ₹{estimatedValue.toFixed(2)} (estimated based on current entries)
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={calculateSettlement} className="w-full">
                Calculate Settlement
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Game Settlement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 p-2 text-left">Player</th>
                    <th className="border border-gray-300 p-2 text-right">Buy-ins</th>
                    <th className="border border-gray-300 p-2 text-right">Invested</th>
                    <th className="border border-gray-300 p-2 text-right">Chips</th>
                    <th className="border border-gray-300 p-2 text-right">Final Value</th>
                    <th className="border border-gray-300 p-2 text-right">Net ±</th>
                  </tr>
                </thead>
                <tbody>
                  {settlements.map(settlement => (
                    <tr key={settlement.playerId}>
                      <td className="border border-gray-300 p-2 font-medium">
                        {settlement.playerName}
                      </td>
                      <td className="border border-gray-300 p-2 text-right">
                        {settlement.buyIns}
                      </td>
                      <td className="border border-gray-300 p-2 text-right">
                        ₹{settlement.totalInvested}
                      </td>
                      <td className="border border-gray-300 p-2 text-right">
                        {settlement.remainingChips}
                      </td>
                      <td className="border border-gray-300 p-2 text-right">
                        ₹{settlement.finalValue.toFixed(2)}
                      </td>
                      <td className={`border border-gray-300 p-2 text-right font-medium ${
                        settlement.netGainLoss >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {settlement.netGainLoss >= 0 ? '+' : ''}₹{settlement.netGainLoss.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 p-4 bg-gray-100 rounded">
              <h3 className="font-medium mb-2">Settlement Summary:</h3>
              <div className="text-sm space-y-1">
                {settlements.map(settlement => (
                  <div key={settlement.playerId}>
                    <span className="font-medium">{settlement.playerName}</span>
                    {settlement.netGainLoss >= 0 ? (
                      <span className="text-green-600"> wins ₹{settlement.netGainLoss.toFixed(2)}</span>
                    ) : (
                      <span className="text-red-600"> owes ₹{Math.abs(settlement.netGainLoss).toFixed(2)}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex gap-2">
            <Button onClick={copyToClipboard} variant="outline" className="flex-1">
              <Copy className="h-4 w-4 mr-2" />
              Copy Results
            </Button>
            <Button onClick={resetGame} variant="secondary" className="flex-1">
              <RotateCcw className="h-4 w-4 mr-2" />
              New Game
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};