import React from 'react';
import { FaUser } from 'react-icons/fa';
import { IoMdFlag } from 'react-icons/io';

const SelectedPlayers = ({ players = [], selectedPlayers = [] }) => {
    const selectedList = players.filter(player => selectedPlayers.includes(player.id));

    if (selectedList.length === 0) {
        return <p className="text-center mt-5">No players selected yet.</p>;
    }

    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-11/12 mx-auto mt-2'>
            {selectedList.map(player => (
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
                            <button className="btn btn-sm" disabled>Selected</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default SelectedPlayers;