import React, { useState, Suspense } from 'react';
import { use } from 'react';
import { FaUser } from 'react-icons/fa';
import { IoMdFlag } from 'react-icons/io';
import SelectedPlayers from '../SelectedPlayers/SelectedPlayers';

const AvailablePlayer = ({ playersPromise, setCoin, coin }) => {
    const players = use(playersPromise);
    const [selectedType, setSelectedType] = useState("available");
    const [selectedPlayers, setSelectedPlayers] = useState([]);

    const handleSelect = (playerId) => {
        if (!selectedPlayers.includes(playerId)) {
            setSelectedPlayers([...selectedPlayers, playerId]);
        }
    };

    return (
        <div>
            {/* Header + Buttons */}
            <div className='flex justify-between items-center w-11/12 mx-auto mt-5'>
                {selectedType === "available" ?
                    <h2 className='text-xl font-bold'>Available Players({players.length})</h2> :
                    <h2 className='text-xl font-bold'>Selected Players({selectedPlayers.length})</h2>
                }
                <div className='flex'>
                    <button
                        onClick={() => setSelectedType("available")}
                        className={`btn ${selectedType === "available" ? "bg-[#E7FE29]" : ""} rounded-r-none`}
                    >
                        Available
                    </button>
                    <button
                        onClick={() => setSelectedType("selected")}
                        className={`btn ${selectedType === "selected" ? "bg-[#E7FE29]" : ""} rounded-l-none`}
                    >
                        Selected({selectedPlayers.length})
                    </button>
                </div>
            </div>

            {/* Available Players */}
            {selectedType === "available" && (
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-11/12 mx-auto mt-2'>
                    {players.map(player => (
                        <div key={player.id} className="card hover:shadow-xl transition duration-300 bg-base-100 w-80 shadow-md p-4 rounded-2xl">

                            <figure className="h-48 bg-gray-200 rounded-xl flex items-center justify-center">
                                <img src={player.playerImg} alt="Player" className="h-full object-contain p-4" />
                            </figure>

                            <div className="mt-4 space-y-3">
                                <h2 className="flex items-center gap-2 text-lg font-semibold">
                                    <FaUser /> {player.playerName}
                                </h2>
                                <div className="flex justify-between items-center text-sm text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <IoMdFlag /> {player.playerCountry}
                                    </div>
                                    <button className="btn btn-xs">{player.playRole}</button>
                                </div>
                                <div className="divider my-1"></div>
                                <p className="font-semibold">Rating <span>({player.rating})</span></p>
                                <div className="flex justify-between text-sm">
                                    <p>{player.battingStyle}</p>
                                    <p>{player.bowlingStyle}</p>
                                </div>
                                <div className="flex justify-between items-center">
                                    <p className="font-semibold">Price: ${player.bplPrice}</p>
                                    <button
                                        className="btn btn-sm"
                                        onClick={() => {
                                            if (coin >= player.bplPrice) {
                                                handleSelect(player.id); // শুধু coin যথেষ্ট হলে select হবে
                                                setCoin(prev => prev - player.bplPrice);
                                                alert(`${player.playerName} is selected`);
                                            } else {
                                                alert("Not Enough Coin To Purchase");
                                                return;
                                            }
                                        }}
                                        disabled={selectedPlayers.includes(player.id)}
                                    >
                                        {selectedPlayers.includes(player.id) ? "Selected" : "Choose Player"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* SelectedPlayers Component */}
            {selectedType === "selected" && (
                <SelectedPlayers players={players} selectedPlayers={selectedPlayers} />
            )}
        </div>
    );
};

export default AvailablePlayer;