export const npcEnter = (player: IPlayer, colshape) => {
  console.log(colshape.getMeta('id'));
  if (colshape.getMeta('id')) {
    player.npcId = colshape.getMeta('id');
  }
};

export const npcLeave = (player: IPlayer, colshape) => {
  player.npcId = null;
};
