// Local customization
exports.label = () => "Отправить ещё раз";
exports.canSend = (last, now) => now - last > 60000;
exports.status = (last, now) => "wait";
