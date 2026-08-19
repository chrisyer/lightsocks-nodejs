
module.exports = class SecureSocket {
    constructor(cipher) {
        this.cipher = cipher;
    }

    encodeBuffer(chunk) {
        // if (Buffer.isBuffer(chunk)) {
        //     chunk = [...chunk];
        // }
        if (!chunk) {
            return;
        }
        let encode = this.cipher.encode(chunk);
        return encode;
    }

    decodeBuffer(chunk) {
        // if (Buffer.isBuffer(chunk)) {
        //     chunk = [...chunk];
        // }
        if (!chunk) {
            return;
        }
        let decode = this.cipher.decode(chunk);
        return decode;
    }
    socketWrite(socket, buffer) {
        let _this = this;
        return new Promise((resolve) => {
            socket.write(_this.encodeBuffer(buffer), function (err) {
                if (err) resolve(err);
                resolve();
            });
        });
    }
    socketRead(socket) {
        let _this = this;
        return new Promise((resolve) => {
            const onData = () => {
                const data = socket.read();
                if (data === null) {
                    // no data to read yet, wait for the next readable event
                    socket.once('readable', onData);
                    return;
                }
                resolve(_this.decodeBuffer(data));
            };
            socket.once('readable', onData);
            socket.once('end', () => resolve(null));
        });
    }
};

