/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
import * as $protobuf from "protobufjs/minimal";

// Common aliases
$protobuf.util.Long = undefined;
$protobuf.configure();

const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const hbb = $root.hbb = (() => {

    /**
     * Namespace hbb.
     * @exports hbb
     * @namespace
     */
    const hbb = {};

    hbb.EncodedVideoFrame = (function() {

        /**
         * Properties of an EncodedVideoFrame.
         * @memberof hbb
         * @interface IEncodedVideoFrame
         * @property {Uint8Array|null} [data] EncodedVideoFrame data
         * @property {boolean|null} [key] EncodedVideoFrame key
         * @property {number|null} [pts] EncodedVideoFrame pts
         */

        /**
         * Constructs a new EncodedVideoFrame.
         * @memberof hbb
         * @classdesc Represents an EncodedVideoFrame.
         * @implements IEncodedVideoFrame
         * @constructor
         * @param {hbb.IEncodedVideoFrame=} [properties] Properties to set
         */
        function EncodedVideoFrame(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * EncodedVideoFrame data.
         * @member {Uint8Array} data
         * @memberof hbb.EncodedVideoFrame
         * @instance
         */
        EncodedVideoFrame.prototype.data = $util.newBuffer([]);

        /**
         * EncodedVideoFrame key.
         * @member {boolean} key
         * @memberof hbb.EncodedVideoFrame
         * @instance
         */
        EncodedVideoFrame.prototype.key = false;

        /**
         * EncodedVideoFrame pts.
         * @member {number} pts
         * @memberof hbb.EncodedVideoFrame
         * @instance
         */
        EncodedVideoFrame.prototype.pts = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Encodes the specified EncodedVideoFrame message. Does not implicitly {@link hbb.EncodedVideoFrame.verify|verify} messages.
         * @function encode
         * @memberof hbb.EncodedVideoFrame
         * @static
         * @param {hbb.IEncodedVideoFrame} message EncodedVideoFrame message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        EncodedVideoFrame.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.data);
            if (message.key != null && Object.hasOwnProperty.call(message, "key"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.key);
            if (message.pts != null && Object.hasOwnProperty.call(message, "pts"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.pts);
            return writer;
        };

        /**
         * Decodes an EncodedVideoFrame message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.EncodedVideoFrame
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.EncodedVideoFrame} EncodedVideoFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        EncodedVideoFrame.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.EncodedVideoFrame();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.data = reader.bytes();
                        break;
                    }
                case 2: {
                        message.key = reader.bool();
                        break;
                    }
                case 3: {
                        message.pts = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for EncodedVideoFrame
         * @function getTypeUrl
         * @memberof hbb.EncodedVideoFrame
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        EncodedVideoFrame.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.EncodedVideoFrame";
        };

        return EncodedVideoFrame;
    })();

    hbb.EncodedVideoFrames = (function() {

        /**
         * Properties of an EncodedVideoFrames.
         * @memberof hbb
         * @interface IEncodedVideoFrames
         * @property {Array.<hbb.IEncodedVideoFrame>|null} [frames] EncodedVideoFrames frames
         */

        /**
         * Constructs a new EncodedVideoFrames.
         * @memberof hbb
         * @classdesc Represents an EncodedVideoFrames.
         * @implements IEncodedVideoFrames
         * @constructor
         * @param {hbb.IEncodedVideoFrames=} [properties] Properties to set
         */
        function EncodedVideoFrames(properties) {
            this.frames = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * EncodedVideoFrames frames.
         * @member {Array.<hbb.IEncodedVideoFrame>} frames
         * @memberof hbb.EncodedVideoFrames
         * @instance
         */
        EncodedVideoFrames.prototype.frames = $util.emptyArray;

        /**
         * Encodes the specified EncodedVideoFrames message. Does not implicitly {@link hbb.EncodedVideoFrames.verify|verify} messages.
         * @function encode
         * @memberof hbb.EncodedVideoFrames
         * @static
         * @param {hbb.IEncodedVideoFrames} message EncodedVideoFrames message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        EncodedVideoFrames.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.frames != null && message.frames.length)
                for (let i = 0; i < message.frames.length; ++i)
                    $root.hbb.EncodedVideoFrame.encode(message.frames[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes an EncodedVideoFrames message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.EncodedVideoFrames
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.EncodedVideoFrames} EncodedVideoFrames
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        EncodedVideoFrames.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.EncodedVideoFrames();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        if (!(message.frames && message.frames.length))
                            message.frames = [];
                        message.frames.push($root.hbb.EncodedVideoFrame.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for EncodedVideoFrames
         * @function getTypeUrl
         * @memberof hbb.EncodedVideoFrames
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        EncodedVideoFrames.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.EncodedVideoFrames";
        };

        return EncodedVideoFrames;
    })();

    hbb.RGB = (function() {

        /**
         * Properties of a RGB.
         * @memberof hbb
         * @interface IRGB
         * @property {boolean|null} [compress] RGB compress
         */

        /**
         * Constructs a new RGB.
         * @memberof hbb
         * @classdesc Represents a RGB.
         * @implements IRGB
         * @constructor
         * @param {hbb.IRGB=} [properties] Properties to set
         */
        function RGB(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RGB compress.
         * @member {boolean} compress
         * @memberof hbb.RGB
         * @instance
         */
        RGB.prototype.compress = false;

        /**
         * Encodes the specified RGB message. Does not implicitly {@link hbb.RGB.verify|verify} messages.
         * @function encode
         * @memberof hbb.RGB
         * @static
         * @param {hbb.IRGB} message RGB message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RGB.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.compress != null && Object.hasOwnProperty.call(message, "compress"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.compress);
            return writer;
        };

        /**
         * Decodes a RGB message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.RGB
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.RGB} RGB
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RGB.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.RGB();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.compress = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for RGB
         * @function getTypeUrl
         * @memberof hbb.RGB
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RGB.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.RGB";
        };

        return RGB;
    })();

    hbb.YUV = (function() {

        /**
         * Properties of a YUV.
         * @memberof hbb
         * @interface IYUV
         * @property {boolean|null} [compress] YUV compress
         * @property {number|null} [stride] YUV stride
         */

        /**
         * Constructs a new YUV.
         * @memberof hbb
         * @classdesc Represents a YUV.
         * @implements IYUV
         * @constructor
         * @param {hbb.IYUV=} [properties] Properties to set
         */
        function YUV(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * YUV compress.
         * @member {boolean} compress
         * @memberof hbb.YUV
         * @instance
         */
        YUV.prototype.compress = false;

        /**
         * YUV stride.
         * @member {number} stride
         * @memberof hbb.YUV
         * @instance
         */
        YUV.prototype.stride = 0;

        /**
         * Encodes the specified YUV message. Does not implicitly {@link hbb.YUV.verify|verify} messages.
         * @function encode
         * @memberof hbb.YUV
         * @static
         * @param {hbb.IYUV} message YUV message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        YUV.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.compress != null && Object.hasOwnProperty.call(message, "compress"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.compress);
            if (message.stride != null && Object.hasOwnProperty.call(message, "stride"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.stride);
            return writer;
        };

        /**
         * Decodes a YUV message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.YUV
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.YUV} YUV
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        YUV.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.YUV();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.compress = reader.bool();
                        break;
                    }
                case 2: {
                        message.stride = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for YUV
         * @function getTypeUrl
         * @memberof hbb.YUV
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        YUV.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.YUV";
        };

        return YUV;
    })();

    /**
     * Chroma enum.
     * @name hbb.Chroma
     * @enum {number}
     * @property {number} I420=0 I420 value
     * @property {number} I444=1 I444 value
     */
    hbb.Chroma = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "I420"] = 0;
        values[valuesById[1] = "I444"] = 1;
        return values;
    })();

    hbb.VideoFrame = (function() {

        /**
         * Properties of a VideoFrame.
         * @memberof hbb
         * @interface IVideoFrame
         * @property {hbb.IEncodedVideoFrames|null} [vp9s] VideoFrame vp9s
         * @property {hbb.IRGB|null} [rgb] VideoFrame rgb
         * @property {hbb.IYUV|null} [yuv] VideoFrame yuv
         * @property {hbb.IEncodedVideoFrames|null} [h264s] VideoFrame h264s
         * @property {hbb.IEncodedVideoFrames|null} [h265s] VideoFrame h265s
         * @property {hbb.IEncodedVideoFrames|null} [vp8s] VideoFrame vp8s
         * @property {hbb.IEncodedVideoFrames|null} [av1s] VideoFrame av1s
         * @property {number|null} [display] VideoFrame display
         */

        /**
         * Constructs a new VideoFrame.
         * @memberof hbb
         * @classdesc Represents a VideoFrame.
         * @implements IVideoFrame
         * @constructor
         * @param {hbb.IVideoFrame=} [properties] Properties to set
         */
        function VideoFrame(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * VideoFrame vp9s.
         * @member {hbb.IEncodedVideoFrames|null|undefined} vp9s
         * @memberof hbb.VideoFrame
         * @instance
         */
        VideoFrame.prototype.vp9s = null;

        /**
         * VideoFrame rgb.
         * @member {hbb.IRGB|null|undefined} rgb
         * @memberof hbb.VideoFrame
         * @instance
         */
        VideoFrame.prototype.rgb = null;

        /**
         * VideoFrame yuv.
         * @member {hbb.IYUV|null|undefined} yuv
         * @memberof hbb.VideoFrame
         * @instance
         */
        VideoFrame.prototype.yuv = null;

        /**
         * VideoFrame h264s.
         * @member {hbb.IEncodedVideoFrames|null|undefined} h264s
         * @memberof hbb.VideoFrame
         * @instance
         */
        VideoFrame.prototype.h264s = null;

        /**
         * VideoFrame h265s.
         * @member {hbb.IEncodedVideoFrames|null|undefined} h265s
         * @memberof hbb.VideoFrame
         * @instance
         */
        VideoFrame.prototype.h265s = null;

        /**
         * VideoFrame vp8s.
         * @member {hbb.IEncodedVideoFrames|null|undefined} vp8s
         * @memberof hbb.VideoFrame
         * @instance
         */
        VideoFrame.prototype.vp8s = null;

        /**
         * VideoFrame av1s.
         * @member {hbb.IEncodedVideoFrames|null|undefined} av1s
         * @memberof hbb.VideoFrame
         * @instance
         */
        VideoFrame.prototype.av1s = null;

        /**
         * VideoFrame display.
         * @member {number} display
         * @memberof hbb.VideoFrame
         * @instance
         */
        VideoFrame.prototype.display = 0;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * VideoFrame union.
         * @member {"vp9s"|"rgb"|"yuv"|"h264s"|"h265s"|"vp8s"|"av1s"|undefined} union
         * @memberof hbb.VideoFrame
         * @instance
         */
        Object.defineProperty(VideoFrame.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["vp9s", "rgb", "yuv", "h264s", "h265s", "vp8s", "av1s"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified VideoFrame message. Does not implicitly {@link hbb.VideoFrame.verify|verify} messages.
         * @function encode
         * @memberof hbb.VideoFrame
         * @static
         * @param {hbb.IVideoFrame} message VideoFrame message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        VideoFrame.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.vp9s != null && Object.hasOwnProperty.call(message, "vp9s"))
                $root.hbb.EncodedVideoFrames.encode(message.vp9s, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
            if (message.rgb != null && Object.hasOwnProperty.call(message, "rgb"))
                $root.hbb.RGB.encode(message.rgb, writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
            if (message.yuv != null && Object.hasOwnProperty.call(message, "yuv"))
                $root.hbb.YUV.encode(message.yuv, writer.uint32(/* id 8, wireType 2 =*/66).fork(), q + 1).ldelim();
            if (message.h264s != null && Object.hasOwnProperty.call(message, "h264s"))
                $root.hbb.EncodedVideoFrames.encode(message.h264s, writer.uint32(/* id 10, wireType 2 =*/82).fork(), q + 1).ldelim();
            if (message.h265s != null && Object.hasOwnProperty.call(message, "h265s"))
                $root.hbb.EncodedVideoFrames.encode(message.h265s, writer.uint32(/* id 11, wireType 2 =*/90).fork(), q + 1).ldelim();
            if (message.vp8s != null && Object.hasOwnProperty.call(message, "vp8s"))
                $root.hbb.EncodedVideoFrames.encode(message.vp8s, writer.uint32(/* id 12, wireType 2 =*/98).fork(), q + 1).ldelim();
            if (message.av1s != null && Object.hasOwnProperty.call(message, "av1s"))
                $root.hbb.EncodedVideoFrames.encode(message.av1s, writer.uint32(/* id 13, wireType 2 =*/106).fork(), q + 1).ldelim();
            if (message.display != null && Object.hasOwnProperty.call(message, "display"))
                writer.uint32(/* id 14, wireType 0 =*/112).int32(message.display);
            return writer;
        };

        /**
         * Decodes a VideoFrame message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.VideoFrame
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.VideoFrame} VideoFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        VideoFrame.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.VideoFrame();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 6: {
                        message.vp9s = $root.hbb.EncodedVideoFrames.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 7: {
                        message.rgb = $root.hbb.RGB.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 8: {
                        message.yuv = $root.hbb.YUV.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 10: {
                        message.h264s = $root.hbb.EncodedVideoFrames.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 11: {
                        message.h265s = $root.hbb.EncodedVideoFrames.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 12: {
                        message.vp8s = $root.hbb.EncodedVideoFrames.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 13: {
                        message.av1s = $root.hbb.EncodedVideoFrames.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 14: {
                        message.display = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for VideoFrame
         * @function getTypeUrl
         * @memberof hbb.VideoFrame
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        VideoFrame.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.VideoFrame";
        };

        return VideoFrame;
    })();

    hbb.DisplayInfo = (function() {

        /**
         * Properties of a DisplayInfo.
         * @memberof hbb
         * @interface IDisplayInfo
         * @property {number|null} [x] DisplayInfo x
         * @property {number|null} [y] DisplayInfo y
         * @property {number|null} [width] DisplayInfo width
         * @property {number|null} [height] DisplayInfo height
         * @property {string|null} [name] DisplayInfo name
         * @property {boolean|null} [online] DisplayInfo online
         * @property {boolean|null} [cursor_embedded] DisplayInfo cursor_embedded
         * @property {hbb.IResolution|null} [original_resolution] DisplayInfo original_resolution
         * @property {number|null} [scale] DisplayInfo scale
         */

        /**
         * Constructs a new DisplayInfo.
         * @memberof hbb
         * @classdesc Represents a DisplayInfo.
         * @implements IDisplayInfo
         * @constructor
         * @param {hbb.IDisplayInfo=} [properties] Properties to set
         */
        function DisplayInfo(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DisplayInfo x.
         * @member {number} x
         * @memberof hbb.DisplayInfo
         * @instance
         */
        DisplayInfo.prototype.x = 0;

        /**
         * DisplayInfo y.
         * @member {number} y
         * @memberof hbb.DisplayInfo
         * @instance
         */
        DisplayInfo.prototype.y = 0;

        /**
         * DisplayInfo width.
         * @member {number} width
         * @memberof hbb.DisplayInfo
         * @instance
         */
        DisplayInfo.prototype.width = 0;

        /**
         * DisplayInfo height.
         * @member {number} height
         * @memberof hbb.DisplayInfo
         * @instance
         */
        DisplayInfo.prototype.height = 0;

        /**
         * DisplayInfo name.
         * @member {string} name
         * @memberof hbb.DisplayInfo
         * @instance
         */
        DisplayInfo.prototype.name = "";

        /**
         * DisplayInfo online.
         * @member {boolean} online
         * @memberof hbb.DisplayInfo
         * @instance
         */
        DisplayInfo.prototype.online = false;

        /**
         * DisplayInfo cursor_embedded.
         * @member {boolean} cursor_embedded
         * @memberof hbb.DisplayInfo
         * @instance
         */
        DisplayInfo.prototype.cursor_embedded = false;

        /**
         * DisplayInfo original_resolution.
         * @member {hbb.IResolution|null|undefined} original_resolution
         * @memberof hbb.DisplayInfo
         * @instance
         */
        DisplayInfo.prototype.original_resolution = null;

        /**
         * DisplayInfo scale.
         * @member {number} scale
         * @memberof hbb.DisplayInfo
         * @instance
         */
        DisplayInfo.prototype.scale = 0;

        /**
         * Encodes the specified DisplayInfo message. Does not implicitly {@link hbb.DisplayInfo.verify|verify} messages.
         * @function encode
         * @memberof hbb.DisplayInfo
         * @static
         * @param {hbb.IDisplayInfo} message DisplayInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DisplayInfo.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.x);
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.y);
            if (message.width != null && Object.hasOwnProperty.call(message, "width"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.width);
            if (message.height != null && Object.hasOwnProperty.call(message, "height"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.height);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.name);
            if (message.online != null && Object.hasOwnProperty.call(message, "online"))
                writer.uint32(/* id 6, wireType 0 =*/48).bool(message.online);
            if (message.cursor_embedded != null && Object.hasOwnProperty.call(message, "cursor_embedded"))
                writer.uint32(/* id 7, wireType 0 =*/56).bool(message.cursor_embedded);
            if (message.original_resolution != null && Object.hasOwnProperty.call(message, "original_resolution"))
                $root.hbb.Resolution.encode(message.original_resolution, writer.uint32(/* id 8, wireType 2 =*/66).fork(), q + 1).ldelim();
            if (message.scale != null && Object.hasOwnProperty.call(message, "scale"))
                writer.uint32(/* id 9, wireType 1 =*/73).double(message.scale);
            return writer;
        };

        /**
         * Decodes a DisplayInfo message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.DisplayInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.DisplayInfo} DisplayInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DisplayInfo.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.DisplayInfo();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.x = reader.sint32();
                        break;
                    }
                case 2: {
                        message.y = reader.sint32();
                        break;
                    }
                case 3: {
                        message.width = reader.int32();
                        break;
                    }
                case 4: {
                        message.height = reader.int32();
                        break;
                    }
                case 5: {
                        message.name = reader.string();
                        break;
                    }
                case 6: {
                        message.online = reader.bool();
                        break;
                    }
                case 7: {
                        message.cursor_embedded = reader.bool();
                        break;
                    }
                case 8: {
                        message.original_resolution = $root.hbb.Resolution.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 9: {
                        message.scale = reader.double();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for DisplayInfo
         * @function getTypeUrl
         * @memberof hbb.DisplayInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        DisplayInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.DisplayInfo";
        };

        return DisplayInfo;
    })();

    hbb.PortForward = (function() {

        /**
         * Properties of a PortForward.
         * @memberof hbb
         * @interface IPortForward
         * @property {string|null} [host] PortForward host
         * @property {number|null} [port] PortForward port
         * @property {boolean|null} [multiplex] PortForward multiplex
         */

        /**
         * Constructs a new PortForward.
         * @memberof hbb
         * @classdesc Represents a PortForward.
         * @implements IPortForward
         * @constructor
         * @param {hbb.IPortForward=} [properties] Properties to set
         */
        function PortForward(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PortForward host.
         * @member {string} host
         * @memberof hbb.PortForward
         * @instance
         */
        PortForward.prototype.host = "";

        /**
         * PortForward port.
         * @member {number} port
         * @memberof hbb.PortForward
         * @instance
         */
        PortForward.prototype.port = 0;

        /**
         * PortForward multiplex.
         * @member {boolean} multiplex
         * @memberof hbb.PortForward
         * @instance
         */
        PortForward.prototype.multiplex = false;

        /**
         * Encodes the specified PortForward message. Does not implicitly {@link hbb.PortForward.verify|verify} messages.
         * @function encode
         * @memberof hbb.PortForward
         * @static
         * @param {hbb.IPortForward} message PortForward message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PortForward.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.host != null && Object.hasOwnProperty.call(message, "host"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.host);
            if (message.port != null && Object.hasOwnProperty.call(message, "port"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.port);
            if (message.multiplex != null && Object.hasOwnProperty.call(message, "multiplex"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.multiplex);
            return writer;
        };

        /**
         * Decodes a PortForward message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PortForward
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PortForward} PortForward
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PortForward.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PortForward();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.host = reader.string();
                        break;
                    }
                case 2: {
                        message.port = reader.int32();
                        break;
                    }
                case 3: {
                        message.multiplex = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PortForward
         * @function getTypeUrl
         * @memberof hbb.PortForward
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PortForward.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PortForward";
        };

        return PortForward;
    })();

    hbb.FileTransfer = (function() {

        /**
         * Properties of a FileTransfer.
         * @memberof hbb
         * @interface IFileTransfer
         * @property {string|null} [dir] FileTransfer dir
         * @property {boolean|null} [show_hidden] FileTransfer show_hidden
         */

        /**
         * Constructs a new FileTransfer.
         * @memberof hbb
         * @classdesc Represents a FileTransfer.
         * @implements IFileTransfer
         * @constructor
         * @param {hbb.IFileTransfer=} [properties] Properties to set
         */
        function FileTransfer(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileTransfer dir.
         * @member {string} dir
         * @memberof hbb.FileTransfer
         * @instance
         */
        FileTransfer.prototype.dir = "";

        /**
         * FileTransfer show_hidden.
         * @member {boolean} show_hidden
         * @memberof hbb.FileTransfer
         * @instance
         */
        FileTransfer.prototype.show_hidden = false;

        /**
         * Encodes the specified FileTransfer message. Does not implicitly {@link hbb.FileTransfer.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileTransfer
         * @static
         * @param {hbb.IFileTransfer} message FileTransfer message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileTransfer.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.dir != null && Object.hasOwnProperty.call(message, "dir"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.dir);
            if (message.show_hidden != null && Object.hasOwnProperty.call(message, "show_hidden"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.show_hidden);
            return writer;
        };

        /**
         * Decodes a FileTransfer message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileTransfer
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileTransfer} FileTransfer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileTransfer.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileTransfer();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.dir = reader.string();
                        break;
                    }
                case 2: {
                        message.show_hidden = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileTransfer
         * @function getTypeUrl
         * @memberof hbb.FileTransfer
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileTransfer.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileTransfer";
        };

        return FileTransfer;
    })();

    hbb.ViewCamera = (function() {

        /**
         * Properties of a ViewCamera.
         * @memberof hbb
         * @interface IViewCamera
         */

        /**
         * Constructs a new ViewCamera.
         * @memberof hbb
         * @classdesc Represents a ViewCamera.
         * @implements IViewCamera
         * @constructor
         * @param {hbb.IViewCamera=} [properties] Properties to set
         */
        function ViewCamera(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Encodes the specified ViewCamera message. Does not implicitly {@link hbb.ViewCamera.verify|verify} messages.
         * @function encode
         * @memberof hbb.ViewCamera
         * @static
         * @param {hbb.IViewCamera} message ViewCamera message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ViewCamera.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Decodes a ViewCamera message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ViewCamera
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ViewCamera} ViewCamera
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ViewCamera.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ViewCamera();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ViewCamera
         * @function getTypeUrl
         * @memberof hbb.ViewCamera
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ViewCamera.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ViewCamera";
        };

        return ViewCamera;
    })();

    hbb.OSLogin = (function() {

        /**
         * Properties of a OSLogin.
         * @memberof hbb
         * @interface IOSLogin
         * @property {string|null} [username] OSLogin username
         * @property {string|null} [password] OSLogin password
         */

        /**
         * Constructs a new OSLogin.
         * @memberof hbb
         * @classdesc Represents a OSLogin.
         * @implements IOSLogin
         * @constructor
         * @param {hbb.IOSLogin=} [properties] Properties to set
         */
        function OSLogin(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * OSLogin username.
         * @member {string} username
         * @memberof hbb.OSLogin
         * @instance
         */
        OSLogin.prototype.username = "";

        /**
         * OSLogin password.
         * @member {string} password
         * @memberof hbb.OSLogin
         * @instance
         */
        OSLogin.prototype.password = "";

        /**
         * Encodes the specified OSLogin message. Does not implicitly {@link hbb.OSLogin.verify|verify} messages.
         * @function encode
         * @memberof hbb.OSLogin
         * @static
         * @param {hbb.IOSLogin} message OSLogin message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OSLogin.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.username != null && Object.hasOwnProperty.call(message, "username"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.username);
            if (message.password != null && Object.hasOwnProperty.call(message, "password"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.password);
            return writer;
        };

        /**
         * Decodes a OSLogin message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.OSLogin
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.OSLogin} OSLogin
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OSLogin.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.OSLogin();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.username = reader.string();
                        break;
                    }
                case 2: {
                        message.password = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for OSLogin
         * @function getTypeUrl
         * @memberof hbb.OSLogin
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        OSLogin.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.OSLogin";
        };

        return OSLogin;
    })();

    hbb.LoginRequest = (function() {

        /**
         * Properties of a LoginRequest.
         * @memberof hbb
         * @interface ILoginRequest
         * @property {string|null} [username] LoginRequest username
         * @property {Uint8Array|null} [password] LoginRequest password
         * @property {string|null} [my_id] LoginRequest my_id
         * @property {string|null} [my_name] LoginRequest my_name
         * @property {hbb.IOptionMessage|null} [option] LoginRequest option
         * @property {hbb.IFileTransfer|null} [file_transfer] LoginRequest file_transfer
         * @property {hbb.IPortForward|null} [port_forward] LoginRequest port_forward
         * @property {hbb.IViewCamera|null} [view_camera] LoginRequest view_camera
         * @property {hbb.ITerminal|null} [terminal] LoginRequest terminal
         * @property {boolean|null} [video_ack_required] LoginRequest video_ack_required
         * @property {number|null} [session_id] LoginRequest session_id
         * @property {string|null} [version] LoginRequest version
         * @property {hbb.IOSLogin|null} [os_login] LoginRequest os_login
         * @property {string|null} [my_platform] LoginRequest my_platform
         * @property {Uint8Array|null} [hwid] LoginRequest hwid
         * @property {string|null} [avatar] LoginRequest avatar
         * @property {Uint8Array|null} [trusted_device_v2_token] LoginRequest trusted_device_v2_token
         * @property {boolean|null} [trusted_device_v2_supported] LoginRequest trusted_device_v2_supported
         */

        /**
         * Constructs a new LoginRequest.
         * @memberof hbb
         * @classdesc Represents a LoginRequest.
         * @implements ILoginRequest
         * @constructor
         * @param {hbb.ILoginRequest=} [properties] Properties to set
         */
        function LoginRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * LoginRequest username.
         * @member {string} username
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.username = "";

        /**
         * LoginRequest password.
         * @member {Uint8Array} password
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.password = $util.newBuffer([]);

        /**
         * LoginRequest my_id.
         * @member {string} my_id
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.my_id = "";

        /**
         * LoginRequest my_name.
         * @member {string} my_name
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.my_name = "";

        /**
         * LoginRequest option.
         * @member {hbb.IOptionMessage|null|undefined} option
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.option = null;

        /**
         * LoginRequest file_transfer.
         * @member {hbb.IFileTransfer|null|undefined} file_transfer
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.file_transfer = null;

        /**
         * LoginRequest port_forward.
         * @member {hbb.IPortForward|null|undefined} port_forward
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.port_forward = null;

        /**
         * LoginRequest view_camera.
         * @member {hbb.IViewCamera|null|undefined} view_camera
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.view_camera = null;

        /**
         * LoginRequest terminal.
         * @member {hbb.ITerminal|null|undefined} terminal
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.terminal = null;

        /**
         * LoginRequest video_ack_required.
         * @member {boolean} video_ack_required
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.video_ack_required = false;

        /**
         * LoginRequest session_id.
         * @member {number} session_id
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.session_id = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * LoginRequest version.
         * @member {string} version
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.version = "";

        /**
         * LoginRequest os_login.
         * @member {hbb.IOSLogin|null|undefined} os_login
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.os_login = null;

        /**
         * LoginRequest my_platform.
         * @member {string} my_platform
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.my_platform = "";

        /**
         * LoginRequest hwid.
         * @member {Uint8Array} hwid
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.hwid = $util.newBuffer([]);

        /**
         * LoginRequest avatar.
         * @member {string} avatar
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.avatar = "";

        /**
         * LoginRequest trusted_device_v2_token.
         * @member {Uint8Array} trusted_device_v2_token
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.trusted_device_v2_token = $util.newBuffer([]);

        /**
         * LoginRequest trusted_device_v2_supported.
         * @member {boolean} trusted_device_v2_supported
         * @memberof hbb.LoginRequest
         * @instance
         */
        LoginRequest.prototype.trusted_device_v2_supported = false;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * LoginRequest union.
         * @member {"file_transfer"|"port_forward"|"view_camera"|"terminal"|undefined} union
         * @memberof hbb.LoginRequest
         * @instance
         */
        Object.defineProperty(LoginRequest.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["file_transfer", "port_forward", "view_camera", "terminal"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified LoginRequest message. Does not implicitly {@link hbb.LoginRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.LoginRequest
         * @static
         * @param {hbb.ILoginRequest} message LoginRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        LoginRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.username != null && Object.hasOwnProperty.call(message, "username"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.username);
            if (message.password != null && Object.hasOwnProperty.call(message, "password"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.password);
            if (message.my_id != null && Object.hasOwnProperty.call(message, "my_id"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.my_id);
            if (message.my_name != null && Object.hasOwnProperty.call(message, "my_name"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.my_name);
            if (message.option != null && Object.hasOwnProperty.call(message, "option"))
                $root.hbb.OptionMessage.encode(message.option, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
            if (message.file_transfer != null && Object.hasOwnProperty.call(message, "file_transfer"))
                $root.hbb.FileTransfer.encode(message.file_transfer, writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
            if (message.port_forward != null && Object.hasOwnProperty.call(message, "port_forward"))
                $root.hbb.PortForward.encode(message.port_forward, writer.uint32(/* id 8, wireType 2 =*/66).fork(), q + 1).ldelim();
            if (message.video_ack_required != null && Object.hasOwnProperty.call(message, "video_ack_required"))
                writer.uint32(/* id 9, wireType 0 =*/72).bool(message.video_ack_required);
            if (message.session_id != null && Object.hasOwnProperty.call(message, "session_id"))
                writer.uint32(/* id 10, wireType 0 =*/80).uint64(message.session_id);
            if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.version);
            if (message.os_login != null && Object.hasOwnProperty.call(message, "os_login"))
                $root.hbb.OSLogin.encode(message.os_login, writer.uint32(/* id 12, wireType 2 =*/98).fork(), q + 1).ldelim();
            if (message.my_platform != null && Object.hasOwnProperty.call(message, "my_platform"))
                writer.uint32(/* id 13, wireType 2 =*/106).string(message.my_platform);
            if (message.hwid != null && Object.hasOwnProperty.call(message, "hwid"))
                writer.uint32(/* id 14, wireType 2 =*/114).bytes(message.hwid);
            if (message.view_camera != null && Object.hasOwnProperty.call(message, "view_camera"))
                $root.hbb.ViewCamera.encode(message.view_camera, writer.uint32(/* id 15, wireType 2 =*/122).fork(), q + 1).ldelim();
            if (message.terminal != null && Object.hasOwnProperty.call(message, "terminal"))
                $root.hbb.Terminal.encode(message.terminal, writer.uint32(/* id 16, wireType 2 =*/130).fork(), q + 1).ldelim();
            if (message.avatar != null && Object.hasOwnProperty.call(message, "avatar"))
                writer.uint32(/* id 17, wireType 2 =*/138).string(message.avatar);
            if (message.trusted_device_v2_token != null && Object.hasOwnProperty.call(message, "trusted_device_v2_token"))
                writer.uint32(/* id 18, wireType 2 =*/146).bytes(message.trusted_device_v2_token);
            if (message.trusted_device_v2_supported != null && Object.hasOwnProperty.call(message, "trusted_device_v2_supported"))
                writer.uint32(/* id 19, wireType 0 =*/152).bool(message.trusted_device_v2_supported);
            return writer;
        };

        /**
         * Decodes a LoginRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.LoginRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.LoginRequest} LoginRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        LoginRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.LoginRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.username = reader.string();
                        break;
                    }
                case 2: {
                        message.password = reader.bytes();
                        break;
                    }
                case 4: {
                        message.my_id = reader.string();
                        break;
                    }
                case 5: {
                        message.my_name = reader.string();
                        break;
                    }
                case 6: {
                        message.option = $root.hbb.OptionMessage.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 7: {
                        message.file_transfer = $root.hbb.FileTransfer.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 8: {
                        message.port_forward = $root.hbb.PortForward.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 15: {
                        message.view_camera = $root.hbb.ViewCamera.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 16: {
                        message.terminal = $root.hbb.Terminal.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 9: {
                        message.video_ack_required = reader.bool();
                        break;
                    }
                case 10: {
                        message.session_id = reader.uint64();
                        break;
                    }
                case 11: {
                        message.version = reader.string();
                        break;
                    }
                case 12: {
                        message.os_login = $root.hbb.OSLogin.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 13: {
                        message.my_platform = reader.string();
                        break;
                    }
                case 14: {
                        message.hwid = reader.bytes();
                        break;
                    }
                case 17: {
                        message.avatar = reader.string();
                        break;
                    }
                case 18: {
                        message.trusted_device_v2_token = reader.bytes();
                        break;
                    }
                case 19: {
                        message.trusted_device_v2_supported = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for LoginRequest
         * @function getTypeUrl
         * @memberof hbb.LoginRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        LoginRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.LoginRequest";
        };

        return LoginRequest;
    })();

    hbb.Terminal = (function() {

        /**
         * Properties of a Terminal.
         * @memberof hbb
         * @interface ITerminal
         * @property {string|null} [service_id] Terminal service_id
         */

        /**
         * Constructs a new Terminal.
         * @memberof hbb
         * @classdesc Represents a Terminal.
         * @implements ITerminal
         * @constructor
         * @param {hbb.ITerminal=} [properties] Properties to set
         */
        function Terminal(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Terminal service_id.
         * @member {string} service_id
         * @memberof hbb.Terminal
         * @instance
         */
        Terminal.prototype.service_id = "";

        /**
         * Encodes the specified Terminal message. Does not implicitly {@link hbb.Terminal.verify|verify} messages.
         * @function encode
         * @memberof hbb.Terminal
         * @static
         * @param {hbb.ITerminal} message Terminal message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Terminal.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.service_id != null && Object.hasOwnProperty.call(message, "service_id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.service_id);
            return writer;
        };

        /**
         * Decodes a Terminal message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.Terminal
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.Terminal} Terminal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Terminal.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.Terminal();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.service_id = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for Terminal
         * @function getTypeUrl
         * @memberof hbb.Terminal
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Terminal.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.Terminal";
        };

        return Terminal;
    })();

    hbb.Auth2FA = (function() {

        /**
         * Properties of an Auth2FA.
         * @memberof hbb
         * @interface IAuth2FA
         * @property {string|null} [code] Auth2FA code
         * @property {Uint8Array|null} [hwid] Auth2FA hwid
         * @property {boolean|null} [trust_this_device] Auth2FA trust_this_device
         */

        /**
         * Constructs a new Auth2FA.
         * @memberof hbb
         * @classdesc Represents an Auth2FA.
         * @implements IAuth2FA
         * @constructor
         * @param {hbb.IAuth2FA=} [properties] Properties to set
         */
        function Auth2FA(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Auth2FA code.
         * @member {string} code
         * @memberof hbb.Auth2FA
         * @instance
         */
        Auth2FA.prototype.code = "";

        /**
         * Auth2FA hwid.
         * @member {Uint8Array} hwid
         * @memberof hbb.Auth2FA
         * @instance
         */
        Auth2FA.prototype.hwid = $util.newBuffer([]);

        /**
         * Auth2FA trust_this_device.
         * @member {boolean} trust_this_device
         * @memberof hbb.Auth2FA
         * @instance
         */
        Auth2FA.prototype.trust_this_device = false;

        /**
         * Encodes the specified Auth2FA message. Does not implicitly {@link hbb.Auth2FA.verify|verify} messages.
         * @function encode
         * @memberof hbb.Auth2FA
         * @static
         * @param {hbb.IAuth2FA} message Auth2FA message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Auth2FA.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.code);
            if (message.hwid != null && Object.hasOwnProperty.call(message, "hwid"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.hwid);
            if (message.trust_this_device != null && Object.hasOwnProperty.call(message, "trust_this_device"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.trust_this_device);
            return writer;
        };

        /**
         * Decodes an Auth2FA message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.Auth2FA
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.Auth2FA} Auth2FA
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Auth2FA.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.Auth2FA();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.string();
                        break;
                    }
                case 2: {
                        message.hwid = reader.bytes();
                        break;
                    }
                case 3: {
                        message.trust_this_device = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for Auth2FA
         * @function getTypeUrl
         * @memberof hbb.Auth2FA
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Auth2FA.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.Auth2FA";
        };

        return Auth2FA;
    })();

    hbb.ChatMessage = (function() {

        /**
         * Properties of a ChatMessage.
         * @memberof hbb
         * @interface IChatMessage
         * @property {string|null} [text] ChatMessage text
         */

        /**
         * Constructs a new ChatMessage.
         * @memberof hbb
         * @classdesc Represents a ChatMessage.
         * @implements IChatMessage
         * @constructor
         * @param {hbb.IChatMessage=} [properties] Properties to set
         */
        function ChatMessage(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChatMessage text.
         * @member {string} text
         * @memberof hbb.ChatMessage
         * @instance
         */
        ChatMessage.prototype.text = "";

        /**
         * Encodes the specified ChatMessage message. Does not implicitly {@link hbb.ChatMessage.verify|verify} messages.
         * @function encode
         * @memberof hbb.ChatMessage
         * @static
         * @param {hbb.IChatMessage} message ChatMessage message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChatMessage.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.text != null && Object.hasOwnProperty.call(message, "text"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.text);
            return writer;
        };

        /**
         * Decodes a ChatMessage message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ChatMessage
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ChatMessage} ChatMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChatMessage.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ChatMessage();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.text = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ChatMessage
         * @function getTypeUrl
         * @memberof hbb.ChatMessage
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ChatMessage.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ChatMessage";
        };

        return ChatMessage;
    })();

    hbb.Features = (function() {

        /**
         * Properties of a Features.
         * @memberof hbb
         * @interface IFeatures
         * @property {boolean|null} [privacy_mode] Features privacy_mode
         * @property {boolean|null} [terminal] Features terminal
         * @property {boolean|null} [port_forward_mux] Features port_forward_mux
         */

        /**
         * Constructs a new Features.
         * @memberof hbb
         * @classdesc Represents a Features.
         * @implements IFeatures
         * @constructor
         * @param {hbb.IFeatures=} [properties] Properties to set
         */
        function Features(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Features privacy_mode.
         * @member {boolean} privacy_mode
         * @memberof hbb.Features
         * @instance
         */
        Features.prototype.privacy_mode = false;

        /**
         * Features terminal.
         * @member {boolean} terminal
         * @memberof hbb.Features
         * @instance
         */
        Features.prototype.terminal = false;

        /**
         * Features port_forward_mux.
         * @member {boolean} port_forward_mux
         * @memberof hbb.Features
         * @instance
         */
        Features.prototype.port_forward_mux = false;

        /**
         * Encodes the specified Features message. Does not implicitly {@link hbb.Features.verify|verify} messages.
         * @function encode
         * @memberof hbb.Features
         * @static
         * @param {hbb.IFeatures} message Features message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Features.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.privacy_mode != null && Object.hasOwnProperty.call(message, "privacy_mode"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.privacy_mode);
            if (message.terminal != null && Object.hasOwnProperty.call(message, "terminal"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.terminal);
            if (message.port_forward_mux != null && Object.hasOwnProperty.call(message, "port_forward_mux"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.port_forward_mux);
            return writer;
        };

        /**
         * Decodes a Features message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.Features
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.Features} Features
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Features.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.Features();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.privacy_mode = reader.bool();
                        break;
                    }
                case 2: {
                        message.terminal = reader.bool();
                        break;
                    }
                case 3: {
                        message.port_forward_mux = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for Features
         * @function getTypeUrl
         * @memberof hbb.Features
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Features.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.Features";
        };

        return Features;
    })();

    hbb.CodecAbility = (function() {

        /**
         * Properties of a CodecAbility.
         * @memberof hbb
         * @interface ICodecAbility
         * @property {boolean|null} [vp8] CodecAbility vp8
         * @property {boolean|null} [vp9] CodecAbility vp9
         * @property {boolean|null} [av1] CodecAbility av1
         * @property {boolean|null} [h264] CodecAbility h264
         * @property {boolean|null} [h265] CodecAbility h265
         */

        /**
         * Constructs a new CodecAbility.
         * @memberof hbb
         * @classdesc Represents a CodecAbility.
         * @implements ICodecAbility
         * @constructor
         * @param {hbb.ICodecAbility=} [properties] Properties to set
         */
        function CodecAbility(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CodecAbility vp8.
         * @member {boolean} vp8
         * @memberof hbb.CodecAbility
         * @instance
         */
        CodecAbility.prototype.vp8 = false;

        /**
         * CodecAbility vp9.
         * @member {boolean} vp9
         * @memberof hbb.CodecAbility
         * @instance
         */
        CodecAbility.prototype.vp9 = false;

        /**
         * CodecAbility av1.
         * @member {boolean} av1
         * @memberof hbb.CodecAbility
         * @instance
         */
        CodecAbility.prototype.av1 = false;

        /**
         * CodecAbility h264.
         * @member {boolean} h264
         * @memberof hbb.CodecAbility
         * @instance
         */
        CodecAbility.prototype.h264 = false;

        /**
         * CodecAbility h265.
         * @member {boolean} h265
         * @memberof hbb.CodecAbility
         * @instance
         */
        CodecAbility.prototype.h265 = false;

        /**
         * Encodes the specified CodecAbility message. Does not implicitly {@link hbb.CodecAbility.verify|verify} messages.
         * @function encode
         * @memberof hbb.CodecAbility
         * @static
         * @param {hbb.ICodecAbility} message CodecAbility message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CodecAbility.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.vp8 != null && Object.hasOwnProperty.call(message, "vp8"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.vp8);
            if (message.vp9 != null && Object.hasOwnProperty.call(message, "vp9"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.vp9);
            if (message.av1 != null && Object.hasOwnProperty.call(message, "av1"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.av1);
            if (message.h264 != null && Object.hasOwnProperty.call(message, "h264"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.h264);
            if (message.h265 != null && Object.hasOwnProperty.call(message, "h265"))
                writer.uint32(/* id 5, wireType 0 =*/40).bool(message.h265);
            return writer;
        };

        /**
         * Decodes a CodecAbility message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CodecAbility
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CodecAbility} CodecAbility
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CodecAbility.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CodecAbility();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.vp8 = reader.bool();
                        break;
                    }
                case 2: {
                        message.vp9 = reader.bool();
                        break;
                    }
                case 3: {
                        message.av1 = reader.bool();
                        break;
                    }
                case 4: {
                        message.h264 = reader.bool();
                        break;
                    }
                case 5: {
                        message.h265 = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CodecAbility
         * @function getTypeUrl
         * @memberof hbb.CodecAbility
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CodecAbility.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CodecAbility";
        };

        return CodecAbility;
    })();

    hbb.SupportedEncoding = (function() {

        /**
         * Properties of a SupportedEncoding.
         * @memberof hbb
         * @interface ISupportedEncoding
         * @property {boolean|null} [h264] SupportedEncoding h264
         * @property {boolean|null} [h265] SupportedEncoding h265
         * @property {boolean|null} [vp8] SupportedEncoding vp8
         * @property {boolean|null} [av1] SupportedEncoding av1
         * @property {hbb.ICodecAbility|null} [i444] SupportedEncoding i444
         */

        /**
         * Constructs a new SupportedEncoding.
         * @memberof hbb
         * @classdesc Represents a SupportedEncoding.
         * @implements ISupportedEncoding
         * @constructor
         * @param {hbb.ISupportedEncoding=} [properties] Properties to set
         */
        function SupportedEncoding(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SupportedEncoding h264.
         * @member {boolean} h264
         * @memberof hbb.SupportedEncoding
         * @instance
         */
        SupportedEncoding.prototype.h264 = false;

        /**
         * SupportedEncoding h265.
         * @member {boolean} h265
         * @memberof hbb.SupportedEncoding
         * @instance
         */
        SupportedEncoding.prototype.h265 = false;

        /**
         * SupportedEncoding vp8.
         * @member {boolean} vp8
         * @memberof hbb.SupportedEncoding
         * @instance
         */
        SupportedEncoding.prototype.vp8 = false;

        /**
         * SupportedEncoding av1.
         * @member {boolean} av1
         * @memberof hbb.SupportedEncoding
         * @instance
         */
        SupportedEncoding.prototype.av1 = false;

        /**
         * SupportedEncoding i444.
         * @member {hbb.ICodecAbility|null|undefined} i444
         * @memberof hbb.SupportedEncoding
         * @instance
         */
        SupportedEncoding.prototype.i444 = null;

        /**
         * Encodes the specified SupportedEncoding message. Does not implicitly {@link hbb.SupportedEncoding.verify|verify} messages.
         * @function encode
         * @memberof hbb.SupportedEncoding
         * @static
         * @param {hbb.ISupportedEncoding} message SupportedEncoding message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SupportedEncoding.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.h264 != null && Object.hasOwnProperty.call(message, "h264"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.h264);
            if (message.h265 != null && Object.hasOwnProperty.call(message, "h265"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.h265);
            if (message.vp8 != null && Object.hasOwnProperty.call(message, "vp8"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.vp8);
            if (message.av1 != null && Object.hasOwnProperty.call(message, "av1"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.av1);
            if (message.i444 != null && Object.hasOwnProperty.call(message, "i444"))
                $root.hbb.CodecAbility.encode(message.i444, writer.uint32(/* id 5, wireType 2 =*/42).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a SupportedEncoding message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.SupportedEncoding
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.SupportedEncoding} SupportedEncoding
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SupportedEncoding.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.SupportedEncoding();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.h264 = reader.bool();
                        break;
                    }
                case 2: {
                        message.h265 = reader.bool();
                        break;
                    }
                case 3: {
                        message.vp8 = reader.bool();
                        break;
                    }
                case 4: {
                        message.av1 = reader.bool();
                        break;
                    }
                case 5: {
                        message.i444 = $root.hbb.CodecAbility.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for SupportedEncoding
         * @function getTypeUrl
         * @memberof hbb.SupportedEncoding
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SupportedEncoding.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.SupportedEncoding";
        };

        return SupportedEncoding;
    })();

    hbb.PeerInfo = (function() {

        /**
         * Properties of a PeerInfo.
         * @memberof hbb
         * @interface IPeerInfo
         * @property {string|null} [username] PeerInfo username
         * @property {string|null} [hostname] PeerInfo hostname
         * @property {string|null} [platform] PeerInfo platform
         * @property {Array.<hbb.IDisplayInfo>|null} [displays] PeerInfo displays
         * @property {number|null} [current_display] PeerInfo current_display
         * @property {boolean|null} [sas_enabled] PeerInfo sas_enabled
         * @property {string|null} [version] PeerInfo version
         * @property {hbb.IFeatures|null} [features] PeerInfo features
         * @property {hbb.ISupportedEncoding|null} [encoding] PeerInfo encoding
         * @property {hbb.ISupportedResolutions|null} [resolutions] PeerInfo resolutions
         * @property {string|null} [platform_additions] PeerInfo platform_additions
         * @property {hbb.IWindowsSessions|null} [windows_sessions] PeerInfo windows_sessions
         */

        /**
         * Constructs a new PeerInfo.
         * @memberof hbb
         * @classdesc Represents a PeerInfo.
         * @implements IPeerInfo
         * @constructor
         * @param {hbb.IPeerInfo=} [properties] Properties to set
         */
        function PeerInfo(properties) {
            this.displays = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PeerInfo username.
         * @member {string} username
         * @memberof hbb.PeerInfo
         * @instance
         */
        PeerInfo.prototype.username = "";

        /**
         * PeerInfo hostname.
         * @member {string} hostname
         * @memberof hbb.PeerInfo
         * @instance
         */
        PeerInfo.prototype.hostname = "";

        /**
         * PeerInfo platform.
         * @member {string} platform
         * @memberof hbb.PeerInfo
         * @instance
         */
        PeerInfo.prototype.platform = "";

        /**
         * PeerInfo displays.
         * @member {Array.<hbb.IDisplayInfo>} displays
         * @memberof hbb.PeerInfo
         * @instance
         */
        PeerInfo.prototype.displays = $util.emptyArray;

        /**
         * PeerInfo current_display.
         * @member {number} current_display
         * @memberof hbb.PeerInfo
         * @instance
         */
        PeerInfo.prototype.current_display = 0;

        /**
         * PeerInfo sas_enabled.
         * @member {boolean} sas_enabled
         * @memberof hbb.PeerInfo
         * @instance
         */
        PeerInfo.prototype.sas_enabled = false;

        /**
         * PeerInfo version.
         * @member {string} version
         * @memberof hbb.PeerInfo
         * @instance
         */
        PeerInfo.prototype.version = "";

        /**
         * PeerInfo features.
         * @member {hbb.IFeatures|null|undefined} features
         * @memberof hbb.PeerInfo
         * @instance
         */
        PeerInfo.prototype.features = null;

        /**
         * PeerInfo encoding.
         * @member {hbb.ISupportedEncoding|null|undefined} encoding
         * @memberof hbb.PeerInfo
         * @instance
         */
        PeerInfo.prototype.encoding = null;

        /**
         * PeerInfo resolutions.
         * @member {hbb.ISupportedResolutions|null|undefined} resolutions
         * @memberof hbb.PeerInfo
         * @instance
         */
        PeerInfo.prototype.resolutions = null;

        /**
         * PeerInfo platform_additions.
         * @member {string} platform_additions
         * @memberof hbb.PeerInfo
         * @instance
         */
        PeerInfo.prototype.platform_additions = "";

        /**
         * PeerInfo windows_sessions.
         * @member {hbb.IWindowsSessions|null|undefined} windows_sessions
         * @memberof hbb.PeerInfo
         * @instance
         */
        PeerInfo.prototype.windows_sessions = null;

        /**
         * Encodes the specified PeerInfo message. Does not implicitly {@link hbb.PeerInfo.verify|verify} messages.
         * @function encode
         * @memberof hbb.PeerInfo
         * @static
         * @param {hbb.IPeerInfo} message PeerInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PeerInfo.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.username != null && Object.hasOwnProperty.call(message, "username"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.username);
            if (message.hostname != null && Object.hasOwnProperty.call(message, "hostname"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.hostname);
            if (message.platform != null && Object.hasOwnProperty.call(message, "platform"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.platform);
            if (message.displays != null && message.displays.length)
                for (let i = 0; i < message.displays.length; ++i)
                    $root.hbb.DisplayInfo.encode(message.displays[i], writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
            if (message.current_display != null && Object.hasOwnProperty.call(message, "current_display"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.current_display);
            if (message.sas_enabled != null && Object.hasOwnProperty.call(message, "sas_enabled"))
                writer.uint32(/* id 6, wireType 0 =*/48).bool(message.sas_enabled);
            if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.version);
            if (message.features != null && Object.hasOwnProperty.call(message, "features"))
                $root.hbb.Features.encode(message.features, writer.uint32(/* id 9, wireType 2 =*/74).fork(), q + 1).ldelim();
            if (message.encoding != null && Object.hasOwnProperty.call(message, "encoding"))
                $root.hbb.SupportedEncoding.encode(message.encoding, writer.uint32(/* id 10, wireType 2 =*/82).fork(), q + 1).ldelim();
            if (message.resolutions != null && Object.hasOwnProperty.call(message, "resolutions"))
                $root.hbb.SupportedResolutions.encode(message.resolutions, writer.uint32(/* id 11, wireType 2 =*/90).fork(), q + 1).ldelim();
            if (message.platform_additions != null && Object.hasOwnProperty.call(message, "platform_additions"))
                writer.uint32(/* id 12, wireType 2 =*/98).string(message.platform_additions);
            if (message.windows_sessions != null && Object.hasOwnProperty.call(message, "windows_sessions"))
                $root.hbb.WindowsSessions.encode(message.windows_sessions, writer.uint32(/* id 13, wireType 2 =*/106).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a PeerInfo message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PeerInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PeerInfo} PeerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PeerInfo.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PeerInfo();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.username = reader.string();
                        break;
                    }
                case 2: {
                        message.hostname = reader.string();
                        break;
                    }
                case 3: {
                        message.platform = reader.string();
                        break;
                    }
                case 4: {
                        if (!(message.displays && message.displays.length))
                            message.displays = [];
                        message.displays.push($root.hbb.DisplayInfo.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 5: {
                        message.current_display = reader.int32();
                        break;
                    }
                case 6: {
                        message.sas_enabled = reader.bool();
                        break;
                    }
                case 7: {
                        message.version = reader.string();
                        break;
                    }
                case 9: {
                        message.features = $root.hbb.Features.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 10: {
                        message.encoding = $root.hbb.SupportedEncoding.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 11: {
                        message.resolutions = $root.hbb.SupportedResolutions.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 12: {
                        message.platform_additions = reader.string();
                        break;
                    }
                case 13: {
                        message.windows_sessions = $root.hbb.WindowsSessions.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PeerInfo
         * @function getTypeUrl
         * @memberof hbb.PeerInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PeerInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PeerInfo";
        };

        return PeerInfo;
    })();

    hbb.WindowsSession = (function() {

        /**
         * Properties of a WindowsSession.
         * @memberof hbb
         * @interface IWindowsSession
         * @property {number|null} [sid] WindowsSession sid
         * @property {string|null} [name] WindowsSession name
         */

        /**
         * Constructs a new WindowsSession.
         * @memberof hbb
         * @classdesc Represents a WindowsSession.
         * @implements IWindowsSession
         * @constructor
         * @param {hbb.IWindowsSession=} [properties] Properties to set
         */
        function WindowsSession(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * WindowsSession sid.
         * @member {number} sid
         * @memberof hbb.WindowsSession
         * @instance
         */
        WindowsSession.prototype.sid = 0;

        /**
         * WindowsSession name.
         * @member {string} name
         * @memberof hbb.WindowsSession
         * @instance
         */
        WindowsSession.prototype.name = "";

        /**
         * Encodes the specified WindowsSession message. Does not implicitly {@link hbb.WindowsSession.verify|verify} messages.
         * @function encode
         * @memberof hbb.WindowsSession
         * @static
         * @param {hbb.IWindowsSession} message WindowsSession message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        WindowsSession.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.sid != null && Object.hasOwnProperty.call(message, "sid"))
                writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.sid);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
            return writer;
        };

        /**
         * Decodes a WindowsSession message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.WindowsSession
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.WindowsSession} WindowsSession
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        WindowsSession.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.WindowsSession();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.sid = reader.uint32();
                        break;
                    }
                case 2: {
                        message.name = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for WindowsSession
         * @function getTypeUrl
         * @memberof hbb.WindowsSession
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        WindowsSession.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.WindowsSession";
        };

        return WindowsSession;
    })();

    hbb.LoginResponse = (function() {

        /**
         * Properties of a LoginResponse.
         * @memberof hbb
         * @interface ILoginResponse
         * @property {string|null} [error] LoginResponse error
         * @property {hbb.IPeerInfo|null} [peer_info] LoginResponse peer_info
         * @property {boolean|null} [enable_trusted_devices] LoginResponse enable_trusted_devices
         * @property {boolean|null} [trusted_device_v2_supported] LoginResponse trusted_device_v2_supported
         * @property {Uint8Array|null} [trusted_device_v2_token] LoginResponse trusted_device_v2_token
         */

        /**
         * Constructs a new LoginResponse.
         * @memberof hbb
         * @classdesc Represents a LoginResponse.
         * @implements ILoginResponse
         * @constructor
         * @param {hbb.ILoginResponse=} [properties] Properties to set
         */
        function LoginResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * LoginResponse error.
         * @member {string|null|undefined} error
         * @memberof hbb.LoginResponse
         * @instance
         */
        LoginResponse.prototype.error = null;

        /**
         * LoginResponse peer_info.
         * @member {hbb.IPeerInfo|null|undefined} peer_info
         * @memberof hbb.LoginResponse
         * @instance
         */
        LoginResponse.prototype.peer_info = null;

        /**
         * LoginResponse enable_trusted_devices.
         * @member {boolean} enable_trusted_devices
         * @memberof hbb.LoginResponse
         * @instance
         */
        LoginResponse.prototype.enable_trusted_devices = false;

        /**
         * LoginResponse trusted_device_v2_supported.
         * @member {boolean} trusted_device_v2_supported
         * @memberof hbb.LoginResponse
         * @instance
         */
        LoginResponse.prototype.trusted_device_v2_supported = false;

        /**
         * LoginResponse trusted_device_v2_token.
         * @member {Uint8Array} trusted_device_v2_token
         * @memberof hbb.LoginResponse
         * @instance
         */
        LoginResponse.prototype.trusted_device_v2_token = $util.newBuffer([]);

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * LoginResponse union.
         * @member {"error"|"peer_info"|undefined} union
         * @memberof hbb.LoginResponse
         * @instance
         */
        Object.defineProperty(LoginResponse.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["error", "peer_info"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified LoginResponse message. Does not implicitly {@link hbb.LoginResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.LoginResponse
         * @static
         * @param {hbb.ILoginResponse} message LoginResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        LoginResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.error != null && Object.hasOwnProperty.call(message, "error"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.error);
            if (message.peer_info != null && Object.hasOwnProperty.call(message, "peer_info"))
                $root.hbb.PeerInfo.encode(message.peer_info, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.enable_trusted_devices != null && Object.hasOwnProperty.call(message, "enable_trusted_devices"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.enable_trusted_devices);
            if (message.trusted_device_v2_supported != null && Object.hasOwnProperty.call(message, "trusted_device_v2_supported"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.trusted_device_v2_supported);
            if (message.trusted_device_v2_token != null && Object.hasOwnProperty.call(message, "trusted_device_v2_token"))
                writer.uint32(/* id 5, wireType 2 =*/42).bytes(message.trusted_device_v2_token);
            return writer;
        };

        /**
         * Decodes a LoginResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.LoginResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.LoginResponse} LoginResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        LoginResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.LoginResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.error = reader.string();
                        break;
                    }
                case 2: {
                        message.peer_info = $root.hbb.PeerInfo.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.enable_trusted_devices = reader.bool();
                        break;
                    }
                case 4: {
                        message.trusted_device_v2_supported = reader.bool();
                        break;
                    }
                case 5: {
                        message.trusted_device_v2_token = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for LoginResponse
         * @function getTypeUrl
         * @memberof hbb.LoginResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        LoginResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.LoginResponse";
        };

        return LoginResponse;
    })();

    hbb.TouchScaleUpdate = (function() {

        /**
         * Properties of a TouchScaleUpdate.
         * @memberof hbb
         * @interface ITouchScaleUpdate
         * @property {number|null} [scale] TouchScaleUpdate scale
         */

        /**
         * Constructs a new TouchScaleUpdate.
         * @memberof hbb
         * @classdesc Represents a TouchScaleUpdate.
         * @implements ITouchScaleUpdate
         * @constructor
         * @param {hbb.ITouchScaleUpdate=} [properties] Properties to set
         */
        function TouchScaleUpdate(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TouchScaleUpdate scale.
         * @member {number} scale
         * @memberof hbb.TouchScaleUpdate
         * @instance
         */
        TouchScaleUpdate.prototype.scale = 0;

        /**
         * Encodes the specified TouchScaleUpdate message. Does not implicitly {@link hbb.TouchScaleUpdate.verify|verify} messages.
         * @function encode
         * @memberof hbb.TouchScaleUpdate
         * @static
         * @param {hbb.ITouchScaleUpdate} message TouchScaleUpdate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TouchScaleUpdate.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.scale != null && Object.hasOwnProperty.call(message, "scale"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.scale);
            return writer;
        };

        /**
         * Decodes a TouchScaleUpdate message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TouchScaleUpdate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TouchScaleUpdate} TouchScaleUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TouchScaleUpdate.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TouchScaleUpdate();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.scale = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TouchScaleUpdate
         * @function getTypeUrl
         * @memberof hbb.TouchScaleUpdate
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TouchScaleUpdate.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TouchScaleUpdate";
        };

        return TouchScaleUpdate;
    })();

    hbb.TouchPanStart = (function() {

        /**
         * Properties of a TouchPanStart.
         * @memberof hbb
         * @interface ITouchPanStart
         * @property {number|null} [x] TouchPanStart x
         * @property {number|null} [y] TouchPanStart y
         */

        /**
         * Constructs a new TouchPanStart.
         * @memberof hbb
         * @classdesc Represents a TouchPanStart.
         * @implements ITouchPanStart
         * @constructor
         * @param {hbb.ITouchPanStart=} [properties] Properties to set
         */
        function TouchPanStart(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TouchPanStart x.
         * @member {number} x
         * @memberof hbb.TouchPanStart
         * @instance
         */
        TouchPanStart.prototype.x = 0;

        /**
         * TouchPanStart y.
         * @member {number} y
         * @memberof hbb.TouchPanStart
         * @instance
         */
        TouchPanStart.prototype.y = 0;

        /**
         * Encodes the specified TouchPanStart message. Does not implicitly {@link hbb.TouchPanStart.verify|verify} messages.
         * @function encode
         * @memberof hbb.TouchPanStart
         * @static
         * @param {hbb.ITouchPanStart} message TouchPanStart message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TouchPanStart.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.x);
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.y);
            return writer;
        };

        /**
         * Decodes a TouchPanStart message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TouchPanStart
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TouchPanStart} TouchPanStart
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TouchPanStart.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TouchPanStart();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.x = reader.int32();
                        break;
                    }
                case 2: {
                        message.y = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TouchPanStart
         * @function getTypeUrl
         * @memberof hbb.TouchPanStart
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TouchPanStart.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TouchPanStart";
        };

        return TouchPanStart;
    })();

    hbb.TouchPanUpdate = (function() {

        /**
         * Properties of a TouchPanUpdate.
         * @memberof hbb
         * @interface ITouchPanUpdate
         * @property {number|null} [x] TouchPanUpdate x
         * @property {number|null} [y] TouchPanUpdate y
         */

        /**
         * Constructs a new TouchPanUpdate.
         * @memberof hbb
         * @classdesc Represents a TouchPanUpdate.
         * @implements ITouchPanUpdate
         * @constructor
         * @param {hbb.ITouchPanUpdate=} [properties] Properties to set
         */
        function TouchPanUpdate(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TouchPanUpdate x.
         * @member {number} x
         * @memberof hbb.TouchPanUpdate
         * @instance
         */
        TouchPanUpdate.prototype.x = 0;

        /**
         * TouchPanUpdate y.
         * @member {number} y
         * @memberof hbb.TouchPanUpdate
         * @instance
         */
        TouchPanUpdate.prototype.y = 0;

        /**
         * Encodes the specified TouchPanUpdate message. Does not implicitly {@link hbb.TouchPanUpdate.verify|verify} messages.
         * @function encode
         * @memberof hbb.TouchPanUpdate
         * @static
         * @param {hbb.ITouchPanUpdate} message TouchPanUpdate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TouchPanUpdate.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.x);
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.y);
            return writer;
        };

        /**
         * Decodes a TouchPanUpdate message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TouchPanUpdate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TouchPanUpdate} TouchPanUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TouchPanUpdate.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TouchPanUpdate();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.x = reader.int32();
                        break;
                    }
                case 2: {
                        message.y = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TouchPanUpdate
         * @function getTypeUrl
         * @memberof hbb.TouchPanUpdate
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TouchPanUpdate.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TouchPanUpdate";
        };

        return TouchPanUpdate;
    })();

    hbb.TouchPanEnd = (function() {

        /**
         * Properties of a TouchPanEnd.
         * @memberof hbb
         * @interface ITouchPanEnd
         * @property {number|null} [x] TouchPanEnd x
         * @property {number|null} [y] TouchPanEnd y
         */

        /**
         * Constructs a new TouchPanEnd.
         * @memberof hbb
         * @classdesc Represents a TouchPanEnd.
         * @implements ITouchPanEnd
         * @constructor
         * @param {hbb.ITouchPanEnd=} [properties] Properties to set
         */
        function TouchPanEnd(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TouchPanEnd x.
         * @member {number} x
         * @memberof hbb.TouchPanEnd
         * @instance
         */
        TouchPanEnd.prototype.x = 0;

        /**
         * TouchPanEnd y.
         * @member {number} y
         * @memberof hbb.TouchPanEnd
         * @instance
         */
        TouchPanEnd.prototype.y = 0;

        /**
         * Encodes the specified TouchPanEnd message. Does not implicitly {@link hbb.TouchPanEnd.verify|verify} messages.
         * @function encode
         * @memberof hbb.TouchPanEnd
         * @static
         * @param {hbb.ITouchPanEnd} message TouchPanEnd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TouchPanEnd.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.x);
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.y);
            return writer;
        };

        /**
         * Decodes a TouchPanEnd message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TouchPanEnd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TouchPanEnd} TouchPanEnd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TouchPanEnd.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TouchPanEnd();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.x = reader.int32();
                        break;
                    }
                case 2: {
                        message.y = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TouchPanEnd
         * @function getTypeUrl
         * @memberof hbb.TouchPanEnd
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TouchPanEnd.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TouchPanEnd";
        };

        return TouchPanEnd;
    })();

    hbb.TouchEvent = (function() {

        /**
         * Properties of a TouchEvent.
         * @memberof hbb
         * @interface ITouchEvent
         * @property {hbb.ITouchScaleUpdate|null} [scale_update] TouchEvent scale_update
         * @property {hbb.ITouchPanStart|null} [pan_start] TouchEvent pan_start
         * @property {hbb.ITouchPanUpdate|null} [pan_update] TouchEvent pan_update
         * @property {hbb.ITouchPanEnd|null} [pan_end] TouchEvent pan_end
         */

        /**
         * Constructs a new TouchEvent.
         * @memberof hbb
         * @classdesc Represents a TouchEvent.
         * @implements ITouchEvent
         * @constructor
         * @param {hbb.ITouchEvent=} [properties] Properties to set
         */
        function TouchEvent(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TouchEvent scale_update.
         * @member {hbb.ITouchScaleUpdate|null|undefined} scale_update
         * @memberof hbb.TouchEvent
         * @instance
         */
        TouchEvent.prototype.scale_update = null;

        /**
         * TouchEvent pan_start.
         * @member {hbb.ITouchPanStart|null|undefined} pan_start
         * @memberof hbb.TouchEvent
         * @instance
         */
        TouchEvent.prototype.pan_start = null;

        /**
         * TouchEvent pan_update.
         * @member {hbb.ITouchPanUpdate|null|undefined} pan_update
         * @memberof hbb.TouchEvent
         * @instance
         */
        TouchEvent.prototype.pan_update = null;

        /**
         * TouchEvent pan_end.
         * @member {hbb.ITouchPanEnd|null|undefined} pan_end
         * @memberof hbb.TouchEvent
         * @instance
         */
        TouchEvent.prototype.pan_end = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * TouchEvent union.
         * @member {"scale_update"|"pan_start"|"pan_update"|"pan_end"|undefined} union
         * @memberof hbb.TouchEvent
         * @instance
         */
        Object.defineProperty(TouchEvent.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["scale_update", "pan_start", "pan_update", "pan_end"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified TouchEvent message. Does not implicitly {@link hbb.TouchEvent.verify|verify} messages.
         * @function encode
         * @memberof hbb.TouchEvent
         * @static
         * @param {hbb.ITouchEvent} message TouchEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TouchEvent.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.scale_update != null && Object.hasOwnProperty.call(message, "scale_update"))
                $root.hbb.TouchScaleUpdate.encode(message.scale_update, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            if (message.pan_start != null && Object.hasOwnProperty.call(message, "pan_start"))
                $root.hbb.TouchPanStart.encode(message.pan_start, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.pan_update != null && Object.hasOwnProperty.call(message, "pan_update"))
                $root.hbb.TouchPanUpdate.encode(message.pan_update, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            if (message.pan_end != null && Object.hasOwnProperty.call(message, "pan_end"))
                $root.hbb.TouchPanEnd.encode(message.pan_end, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a TouchEvent message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TouchEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TouchEvent} TouchEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TouchEvent.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TouchEvent();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.scale_update = $root.hbb.TouchScaleUpdate.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        message.pan_start = $root.hbb.TouchPanStart.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.pan_update = $root.hbb.TouchPanUpdate.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        message.pan_end = $root.hbb.TouchPanEnd.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TouchEvent
         * @function getTypeUrl
         * @memberof hbb.TouchEvent
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TouchEvent.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TouchEvent";
        };

        return TouchEvent;
    })();

    hbb.PointerDeviceEvent = (function() {

        /**
         * Properties of a PointerDeviceEvent.
         * @memberof hbb
         * @interface IPointerDeviceEvent
         * @property {hbb.ITouchEvent|null} [touch_event] PointerDeviceEvent touch_event
         * @property {Array.<hbb.ControlKey>|null} [modifiers] PointerDeviceEvent modifiers
         */

        /**
         * Constructs a new PointerDeviceEvent.
         * @memberof hbb
         * @classdesc Represents a PointerDeviceEvent.
         * @implements IPointerDeviceEvent
         * @constructor
         * @param {hbb.IPointerDeviceEvent=} [properties] Properties to set
         */
        function PointerDeviceEvent(properties) {
            this.modifiers = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PointerDeviceEvent touch_event.
         * @member {hbb.ITouchEvent|null|undefined} touch_event
         * @memberof hbb.PointerDeviceEvent
         * @instance
         */
        PointerDeviceEvent.prototype.touch_event = null;

        /**
         * PointerDeviceEvent modifiers.
         * @member {Array.<hbb.ControlKey>} modifiers
         * @memberof hbb.PointerDeviceEvent
         * @instance
         */
        PointerDeviceEvent.prototype.modifiers = $util.emptyArray;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * PointerDeviceEvent union.
         * @member {"touch_event"|undefined} union
         * @memberof hbb.PointerDeviceEvent
         * @instance
         */
        Object.defineProperty(PointerDeviceEvent.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["touch_event"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified PointerDeviceEvent message. Does not implicitly {@link hbb.PointerDeviceEvent.verify|verify} messages.
         * @function encode
         * @memberof hbb.PointerDeviceEvent
         * @static
         * @param {hbb.IPointerDeviceEvent} message PointerDeviceEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PointerDeviceEvent.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.touch_event != null && Object.hasOwnProperty.call(message, "touch_event"))
                $root.hbb.TouchEvent.encode(message.touch_event, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            if (message.modifiers != null && message.modifiers.length) {
                writer.uint32(/* id 2, wireType 2 =*/18).fork();
                for (let i = 0; i < message.modifiers.length; ++i)
                    writer.int32(message.modifiers[i]);
                writer.ldelim();
            }
            return writer;
        };

        /**
         * Decodes a PointerDeviceEvent message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PointerDeviceEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PointerDeviceEvent} PointerDeviceEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PointerDeviceEvent.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PointerDeviceEvent();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.touch_event = $root.hbb.TouchEvent.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        if (!(message.modifiers && message.modifiers.length))
                            message.modifiers = [];
                        if ((tag & 7) === 2) {
                            let end2 = reader.uint32() + reader.pos;
                            if (end2 > reader.len)
                                throw RangeError("index out of range");
                            reader.len = end2;
                            while (reader.pos < end2)
                                message.modifiers.push(reader.int32());
                            if (reader.pos !== end2)
                                throw RangeError("index out of range");
                            reader.len = end;
                        } else
                            message.modifiers.push(reader.int32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PointerDeviceEvent
         * @function getTypeUrl
         * @memberof hbb.PointerDeviceEvent
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PointerDeviceEvent.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PointerDeviceEvent";
        };

        return PointerDeviceEvent;
    })();

    hbb.MouseEvent = (function() {

        /**
         * Properties of a MouseEvent.
         * @memberof hbb
         * @interface IMouseEvent
         * @property {number|null} [mask] MouseEvent mask
         * @property {number|null} [x] MouseEvent x
         * @property {number|null} [y] MouseEvent y
         * @property {Array.<hbb.ControlKey>|null} [modifiers] MouseEvent modifiers
         */

        /**
         * Constructs a new MouseEvent.
         * @memberof hbb
         * @classdesc Represents a MouseEvent.
         * @implements IMouseEvent
         * @constructor
         * @param {hbb.IMouseEvent=} [properties] Properties to set
         */
        function MouseEvent(properties) {
            this.modifiers = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MouseEvent mask.
         * @member {number} mask
         * @memberof hbb.MouseEvent
         * @instance
         */
        MouseEvent.prototype.mask = 0;

        /**
         * MouseEvent x.
         * @member {number} x
         * @memberof hbb.MouseEvent
         * @instance
         */
        MouseEvent.prototype.x = 0;

        /**
         * MouseEvent y.
         * @member {number} y
         * @memberof hbb.MouseEvent
         * @instance
         */
        MouseEvent.prototype.y = 0;

        /**
         * MouseEvent modifiers.
         * @member {Array.<hbb.ControlKey>} modifiers
         * @memberof hbb.MouseEvent
         * @instance
         */
        MouseEvent.prototype.modifiers = $util.emptyArray;

        /**
         * Encodes the specified MouseEvent message. Does not implicitly {@link hbb.MouseEvent.verify|verify} messages.
         * @function encode
         * @memberof hbb.MouseEvent
         * @static
         * @param {hbb.IMouseEvent} message MouseEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MouseEvent.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.mask != null && Object.hasOwnProperty.call(message, "mask"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.mask);
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.x);
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.y);
            if (message.modifiers != null && message.modifiers.length) {
                writer.uint32(/* id 4, wireType 2 =*/34).fork();
                for (let i = 0; i < message.modifiers.length; ++i)
                    writer.int32(message.modifiers[i]);
                writer.ldelim();
            }
            return writer;
        };

        /**
         * Decodes a MouseEvent message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.MouseEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.MouseEvent} MouseEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MouseEvent.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.MouseEvent();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.mask = reader.int32();
                        break;
                    }
                case 2: {
                        message.x = reader.sint32();
                        break;
                    }
                case 3: {
                        message.y = reader.sint32();
                        break;
                    }
                case 4: {
                        if (!(message.modifiers && message.modifiers.length))
                            message.modifiers = [];
                        if ((tag & 7) === 2) {
                            let end2 = reader.uint32() + reader.pos;
                            if (end2 > reader.len)
                                throw RangeError("index out of range");
                            reader.len = end2;
                            while (reader.pos < end2)
                                message.modifiers.push(reader.int32());
                            if (reader.pos !== end2)
                                throw RangeError("index out of range");
                            reader.len = end;
                        } else
                            message.modifiers.push(reader.int32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for MouseEvent
         * @function getTypeUrl
         * @memberof hbb.MouseEvent
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        MouseEvent.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.MouseEvent";
        };

        return MouseEvent;
    })();

    /**
     * KeyboardMode enum.
     * @name hbb.KeyboardMode
     * @enum {number}
     * @property {number} Legacy=0 Legacy value
     * @property {number} Map=1 Map value
     * @property {number} Translate=2 Translate value
     * @property {number} Auto=3 Auto value
     */
    hbb.KeyboardMode = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "Legacy"] = 0;
        values[valuesById[1] = "Map"] = 1;
        values[valuesById[2] = "Translate"] = 2;
        values[valuesById[3] = "Auto"] = 3;
        return values;
    })();

    /**
     * ControlKey enum.
     * @name hbb.ControlKey
     * @enum {number}
     * @property {number} Unknown=0 Unknown value
     * @property {number} Alt=1 Alt value
     * @property {number} Backspace=2 Backspace value
     * @property {number} CapsLock=3 CapsLock value
     * @property {number} Control=4 Control value
     * @property {number} Delete=5 Delete value
     * @property {number} DownArrow=6 DownArrow value
     * @property {number} End=7 End value
     * @property {number} Escape=8 Escape value
     * @property {number} F1=9 F1 value
     * @property {number} F10=10 F10 value
     * @property {number} F11=11 F11 value
     * @property {number} F12=12 F12 value
     * @property {number} F2=13 F2 value
     * @property {number} F3=14 F3 value
     * @property {number} F4=15 F4 value
     * @property {number} F5=16 F5 value
     * @property {number} F6=17 F6 value
     * @property {number} F7=18 F7 value
     * @property {number} F8=19 F8 value
     * @property {number} F9=20 F9 value
     * @property {number} Home=21 Home value
     * @property {number} LeftArrow=22 LeftArrow value
     * @property {number} Meta=23 meta key (also known as "windows"; "super"; and "command")
     * @property {number} Option=24 option key on macOS (alt key on Linux and Windows)
     * @property {number} PageDown=25 PageDown value
     * @property {number} PageUp=26 PageUp value
     * @property {number} Return=27 Return value
     * @property {number} RightArrow=28 RightArrow value
     * @property {number} Shift=29 Shift value
     * @property {number} Space=30 Space value
     * @property {number} Tab=31 Tab value
     * @property {number} UpArrow=32 UpArrow value
     * @property {number} Numpad0=33 Numpad0 value
     * @property {number} Numpad1=34 Numpad1 value
     * @property {number} Numpad2=35 Numpad2 value
     * @property {number} Numpad3=36 Numpad3 value
     * @property {number} Numpad4=37 Numpad4 value
     * @property {number} Numpad5=38 Numpad5 value
     * @property {number} Numpad6=39 Numpad6 value
     * @property {number} Numpad7=40 Numpad7 value
     * @property {number} Numpad8=41 Numpad8 value
     * @property {number} Numpad9=42 Numpad9 value
     * @property {number} Cancel=43 Cancel value
     * @property {number} Clear=44 Clear value
     * @property {number} Menu=45 Menu value
     * @property {number} Pause=46 Pause value
     * @property {number} Kana=47 Kana value
     * @property {number} Hangul=48 Hangul value
     * @property {number} Junja=49 Junja value
     * @property {number} Final=50 Final value
     * @property {number} Hanja=51 Hanja value
     * @property {number} Kanji=52 Kanji value
     * @property {number} Convert=53 Convert value
     * @property {number} Select=54 Select value
     * @property {number} Print=55 Print value
     * @property {number} Execute=56 Execute value
     * @property {number} Snapshot=57 Snapshot value
     * @property {number} Insert=58 Insert value
     * @property {number} Help=59 Help value
     * @property {number} Sleep=60 Sleep value
     * @property {number} Separator=61 Separator value
     * @property {number} Scroll=62 Scroll value
     * @property {number} NumLock=63 NumLock value
     * @property {number} RWin=64 RWin value
     * @property {number} Apps=65 Apps value
     * @property {number} Multiply=66 Multiply value
     * @property {number} Add=67 Add value
     * @property {number} Subtract=68 Subtract value
     * @property {number} Decimal=69 Decimal value
     * @property {number} Divide=70 Divide value
     * @property {number} Equals=71 Equals value
     * @property {number} NumpadEnter=72 NumpadEnter value
     * @property {number} RShift=73 RShift value
     * @property {number} RControl=74 RControl value
     * @property {number} RAlt=75 RAlt value
     * @property {number} VolumeMute=76 VolumeMute value
     * @property {number} VolumeUp=77 VolumeUp value
     * @property {number} VolumeDown=78 VolumeDown value
     * @property {number} Power=79 Power value
     * @property {number} CtrlAltDel=100 CtrlAltDel value
     * @property {number} LockScreen=101 LockScreen value
     */
    hbb.ControlKey = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "Unknown"] = 0;
        values[valuesById[1] = "Alt"] = 1;
        values[valuesById[2] = "Backspace"] = 2;
        values[valuesById[3] = "CapsLock"] = 3;
        values[valuesById[4] = "Control"] = 4;
        values[valuesById[5] = "Delete"] = 5;
        values[valuesById[6] = "DownArrow"] = 6;
        values[valuesById[7] = "End"] = 7;
        values[valuesById[8] = "Escape"] = 8;
        values[valuesById[9] = "F1"] = 9;
        values[valuesById[10] = "F10"] = 10;
        values[valuesById[11] = "F11"] = 11;
        values[valuesById[12] = "F12"] = 12;
        values[valuesById[13] = "F2"] = 13;
        values[valuesById[14] = "F3"] = 14;
        values[valuesById[15] = "F4"] = 15;
        values[valuesById[16] = "F5"] = 16;
        values[valuesById[17] = "F6"] = 17;
        values[valuesById[18] = "F7"] = 18;
        values[valuesById[19] = "F8"] = 19;
        values[valuesById[20] = "F9"] = 20;
        values[valuesById[21] = "Home"] = 21;
        values[valuesById[22] = "LeftArrow"] = 22;
        values[valuesById[23] = "Meta"] = 23;
        values[valuesById[24] = "Option"] = 24;
        values[valuesById[25] = "PageDown"] = 25;
        values[valuesById[26] = "PageUp"] = 26;
        values[valuesById[27] = "Return"] = 27;
        values[valuesById[28] = "RightArrow"] = 28;
        values[valuesById[29] = "Shift"] = 29;
        values[valuesById[30] = "Space"] = 30;
        values[valuesById[31] = "Tab"] = 31;
        values[valuesById[32] = "UpArrow"] = 32;
        values[valuesById[33] = "Numpad0"] = 33;
        values[valuesById[34] = "Numpad1"] = 34;
        values[valuesById[35] = "Numpad2"] = 35;
        values[valuesById[36] = "Numpad3"] = 36;
        values[valuesById[37] = "Numpad4"] = 37;
        values[valuesById[38] = "Numpad5"] = 38;
        values[valuesById[39] = "Numpad6"] = 39;
        values[valuesById[40] = "Numpad7"] = 40;
        values[valuesById[41] = "Numpad8"] = 41;
        values[valuesById[42] = "Numpad9"] = 42;
        values[valuesById[43] = "Cancel"] = 43;
        values[valuesById[44] = "Clear"] = 44;
        values[valuesById[45] = "Menu"] = 45;
        values[valuesById[46] = "Pause"] = 46;
        values[valuesById[47] = "Kana"] = 47;
        values[valuesById[48] = "Hangul"] = 48;
        values[valuesById[49] = "Junja"] = 49;
        values[valuesById[50] = "Final"] = 50;
        values[valuesById[51] = "Hanja"] = 51;
        values[valuesById[52] = "Kanji"] = 52;
        values[valuesById[53] = "Convert"] = 53;
        values[valuesById[54] = "Select"] = 54;
        values[valuesById[55] = "Print"] = 55;
        values[valuesById[56] = "Execute"] = 56;
        values[valuesById[57] = "Snapshot"] = 57;
        values[valuesById[58] = "Insert"] = 58;
        values[valuesById[59] = "Help"] = 59;
        values[valuesById[60] = "Sleep"] = 60;
        values[valuesById[61] = "Separator"] = 61;
        values[valuesById[62] = "Scroll"] = 62;
        values[valuesById[63] = "NumLock"] = 63;
        values[valuesById[64] = "RWin"] = 64;
        values[valuesById[65] = "Apps"] = 65;
        values[valuesById[66] = "Multiply"] = 66;
        values[valuesById[67] = "Add"] = 67;
        values[valuesById[68] = "Subtract"] = 68;
        values[valuesById[69] = "Decimal"] = 69;
        values[valuesById[70] = "Divide"] = 70;
        values[valuesById[71] = "Equals"] = 71;
        values[valuesById[72] = "NumpadEnter"] = 72;
        values[valuesById[73] = "RShift"] = 73;
        values[valuesById[74] = "RControl"] = 74;
        values[valuesById[75] = "RAlt"] = 75;
        values[valuesById[76] = "VolumeMute"] = 76;
        values[valuesById[77] = "VolumeUp"] = 77;
        values[valuesById[78] = "VolumeDown"] = 78;
        values[valuesById[79] = "Power"] = 79;
        values[valuesById[100] = "CtrlAltDel"] = 100;
        values[valuesById[101] = "LockScreen"] = 101;
        return values;
    })();

    hbb.KeyEvent = (function() {

        /**
         * Properties of a KeyEvent.
         * @memberof hbb
         * @interface IKeyEvent
         * @property {boolean|null} [down] KeyEvent down
         * @property {boolean|null} [press] KeyEvent press
         * @property {hbb.ControlKey|null} [control_key] KeyEvent control_key
         * @property {number|null} [chr] KeyEvent chr
         * @property {number|null} [unicode] KeyEvent unicode
         * @property {string|null} [seq] KeyEvent seq
         * @property {number|null} [win2win_hotkey] KeyEvent win2win_hotkey
         * @property {Array.<hbb.ControlKey>|null} [modifiers] KeyEvent modifiers
         * @property {hbb.KeyboardMode|null} [mode] KeyEvent mode
         */

        /**
         * Constructs a new KeyEvent.
         * @memberof hbb
         * @classdesc Represents a KeyEvent.
         * @implements IKeyEvent
         * @constructor
         * @param {hbb.IKeyEvent=} [properties] Properties to set
         */
        function KeyEvent(properties) {
            this.modifiers = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * KeyEvent down.
         * @member {boolean} down
         * @memberof hbb.KeyEvent
         * @instance
         */
        KeyEvent.prototype.down = false;

        /**
         * KeyEvent press.
         * @member {boolean} press
         * @memberof hbb.KeyEvent
         * @instance
         */
        KeyEvent.prototype.press = false;

        /**
         * KeyEvent control_key.
         * @member {hbb.ControlKey|null|undefined} control_key
         * @memberof hbb.KeyEvent
         * @instance
         */
        KeyEvent.prototype.control_key = null;

        /**
         * KeyEvent chr.
         * @member {number|null|undefined} chr
         * @memberof hbb.KeyEvent
         * @instance
         */
        KeyEvent.prototype.chr = null;

        /**
         * KeyEvent unicode.
         * @member {number|null|undefined} unicode
         * @memberof hbb.KeyEvent
         * @instance
         */
        KeyEvent.prototype.unicode = null;

        /**
         * KeyEvent seq.
         * @member {string|null|undefined} seq
         * @memberof hbb.KeyEvent
         * @instance
         */
        KeyEvent.prototype.seq = null;

        /**
         * KeyEvent win2win_hotkey.
         * @member {number|null|undefined} win2win_hotkey
         * @memberof hbb.KeyEvent
         * @instance
         */
        KeyEvent.prototype.win2win_hotkey = null;

        /**
         * KeyEvent modifiers.
         * @member {Array.<hbb.ControlKey>} modifiers
         * @memberof hbb.KeyEvent
         * @instance
         */
        KeyEvent.prototype.modifiers = $util.emptyArray;

        /**
         * KeyEvent mode.
         * @member {hbb.KeyboardMode} mode
         * @memberof hbb.KeyEvent
         * @instance
         */
        KeyEvent.prototype.mode = 0;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * KeyEvent union.
         * @member {"control_key"|"chr"|"unicode"|"seq"|"win2win_hotkey"|undefined} union
         * @memberof hbb.KeyEvent
         * @instance
         */
        Object.defineProperty(KeyEvent.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["control_key", "chr", "unicode", "seq", "win2win_hotkey"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified KeyEvent message. Does not implicitly {@link hbb.KeyEvent.verify|verify} messages.
         * @function encode
         * @memberof hbb.KeyEvent
         * @static
         * @param {hbb.IKeyEvent} message KeyEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        KeyEvent.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.down != null && Object.hasOwnProperty.call(message, "down"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.down);
            if (message.press != null && Object.hasOwnProperty.call(message, "press"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.press);
            if (message.control_key != null && Object.hasOwnProperty.call(message, "control_key"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.control_key);
            if (message.chr != null && Object.hasOwnProperty.call(message, "chr"))
                writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.chr);
            if (message.unicode != null && Object.hasOwnProperty.call(message, "unicode"))
                writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.unicode);
            if (message.seq != null && Object.hasOwnProperty.call(message, "seq"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.seq);
            if (message.win2win_hotkey != null && Object.hasOwnProperty.call(message, "win2win_hotkey"))
                writer.uint32(/* id 7, wireType 0 =*/56).uint32(message.win2win_hotkey);
            if (message.modifiers != null && message.modifiers.length) {
                writer.uint32(/* id 8, wireType 2 =*/66).fork();
                for (let i = 0; i < message.modifiers.length; ++i)
                    writer.int32(message.modifiers[i]);
                writer.ldelim();
            }
            if (message.mode != null && Object.hasOwnProperty.call(message, "mode"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.mode);
            return writer;
        };

        /**
         * Decodes a KeyEvent message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.KeyEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.KeyEvent} KeyEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        KeyEvent.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.KeyEvent();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.down = reader.bool();
                        break;
                    }
                case 2: {
                        message.press = reader.bool();
                        break;
                    }
                case 3: {
                        message.control_key = reader.int32();
                        break;
                    }
                case 4: {
                        message.chr = reader.uint32();
                        break;
                    }
                case 5: {
                        message.unicode = reader.uint32();
                        break;
                    }
                case 6: {
                        message.seq = reader.string();
                        break;
                    }
                case 7: {
                        message.win2win_hotkey = reader.uint32();
                        break;
                    }
                case 8: {
                        if (!(message.modifiers && message.modifiers.length))
                            message.modifiers = [];
                        if ((tag & 7) === 2) {
                            let end2 = reader.uint32() + reader.pos;
                            if (end2 > reader.len)
                                throw RangeError("index out of range");
                            reader.len = end2;
                            while (reader.pos < end2)
                                message.modifiers.push(reader.int32());
                            if (reader.pos !== end2)
                                throw RangeError("index out of range");
                            reader.len = end;
                        } else
                            message.modifiers.push(reader.int32());
                        break;
                    }
                case 9: {
                        message.mode = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for KeyEvent
         * @function getTypeUrl
         * @memberof hbb.KeyEvent
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        KeyEvent.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.KeyEvent";
        };

        return KeyEvent;
    })();

    hbb.CursorData = (function() {

        /**
         * Properties of a CursorData.
         * @memberof hbb
         * @interface ICursorData
         * @property {number|null} [id] CursorData id
         * @property {number|null} [hotx] CursorData hotx
         * @property {number|null} [hoty] CursorData hoty
         * @property {number|null} [width] CursorData width
         * @property {number|null} [height] CursorData height
         * @property {Uint8Array|null} [colors] CursorData colors
         */

        /**
         * Constructs a new CursorData.
         * @memberof hbb
         * @classdesc Represents a CursorData.
         * @implements ICursorData
         * @constructor
         * @param {hbb.ICursorData=} [properties] Properties to set
         */
        function CursorData(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CursorData id.
         * @member {number} id
         * @memberof hbb.CursorData
         * @instance
         */
        CursorData.prototype.id = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * CursorData hotx.
         * @member {number} hotx
         * @memberof hbb.CursorData
         * @instance
         */
        CursorData.prototype.hotx = 0;

        /**
         * CursorData hoty.
         * @member {number} hoty
         * @memberof hbb.CursorData
         * @instance
         */
        CursorData.prototype.hoty = 0;

        /**
         * CursorData width.
         * @member {number} width
         * @memberof hbb.CursorData
         * @instance
         */
        CursorData.prototype.width = 0;

        /**
         * CursorData height.
         * @member {number} height
         * @memberof hbb.CursorData
         * @instance
         */
        CursorData.prototype.height = 0;

        /**
         * CursorData colors.
         * @member {Uint8Array} colors
         * @memberof hbb.CursorData
         * @instance
         */
        CursorData.prototype.colors = $util.newBuffer([]);

        /**
         * Encodes the specified CursorData message. Does not implicitly {@link hbb.CursorData.verify|verify} messages.
         * @function encode
         * @memberof hbb.CursorData
         * @static
         * @param {hbb.ICursorData} message CursorData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CursorData.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.id);
            if (message.hotx != null && Object.hasOwnProperty.call(message, "hotx"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.hotx);
            if (message.hoty != null && Object.hasOwnProperty.call(message, "hoty"))
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.hoty);
            if (message.width != null && Object.hasOwnProperty.call(message, "width"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.width);
            if (message.height != null && Object.hasOwnProperty.call(message, "height"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.height);
            if (message.colors != null && Object.hasOwnProperty.call(message, "colors"))
                writer.uint32(/* id 6, wireType 2 =*/50).bytes(message.colors);
            return writer;
        };

        /**
         * Decodes a CursorData message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CursorData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CursorData} CursorData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CursorData.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CursorData();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.uint64();
                        break;
                    }
                case 2: {
                        message.hotx = reader.sint32();
                        break;
                    }
                case 3: {
                        message.hoty = reader.sint32();
                        break;
                    }
                case 4: {
                        message.width = reader.int32();
                        break;
                    }
                case 5: {
                        message.height = reader.int32();
                        break;
                    }
                case 6: {
                        message.colors = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CursorData
         * @function getTypeUrl
         * @memberof hbb.CursorData
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CursorData.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CursorData";
        };

        return CursorData;
    })();

    hbb.CursorPosition = (function() {

        /**
         * Properties of a CursorPosition.
         * @memberof hbb
         * @interface ICursorPosition
         * @property {number|null} [x] CursorPosition x
         * @property {number|null} [y] CursorPosition y
         */

        /**
         * Constructs a new CursorPosition.
         * @memberof hbb
         * @classdesc Represents a CursorPosition.
         * @implements ICursorPosition
         * @constructor
         * @param {hbb.ICursorPosition=} [properties] Properties to set
         */
        function CursorPosition(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CursorPosition x.
         * @member {number} x
         * @memberof hbb.CursorPosition
         * @instance
         */
        CursorPosition.prototype.x = 0;

        /**
         * CursorPosition y.
         * @member {number} y
         * @memberof hbb.CursorPosition
         * @instance
         */
        CursorPosition.prototype.y = 0;

        /**
         * Encodes the specified CursorPosition message. Does not implicitly {@link hbb.CursorPosition.verify|verify} messages.
         * @function encode
         * @memberof hbb.CursorPosition
         * @static
         * @param {hbb.ICursorPosition} message CursorPosition message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CursorPosition.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.x);
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.y);
            return writer;
        };

        /**
         * Decodes a CursorPosition message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CursorPosition
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CursorPosition} CursorPosition
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CursorPosition.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CursorPosition();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.x = reader.sint32();
                        break;
                    }
                case 2: {
                        message.y = reader.sint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CursorPosition
         * @function getTypeUrl
         * @memberof hbb.CursorPosition
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CursorPosition.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CursorPosition";
        };

        return CursorPosition;
    })();

    hbb.Hash = (function() {

        /**
         * Properties of a Hash.
         * @memberof hbb
         * @interface IHash
         * @property {string|null} [salt] Hash salt
         * @property {string|null} [challenge] Hash challenge
         */

        /**
         * Constructs a new Hash.
         * @memberof hbb
         * @classdesc Represents a Hash.
         * @implements IHash
         * @constructor
         * @param {hbb.IHash=} [properties] Properties to set
         */
        function Hash(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Hash salt.
         * @member {string} salt
         * @memberof hbb.Hash
         * @instance
         */
        Hash.prototype.salt = "";

        /**
         * Hash challenge.
         * @member {string} challenge
         * @memberof hbb.Hash
         * @instance
         */
        Hash.prototype.challenge = "";

        /**
         * Encodes the specified Hash message. Does not implicitly {@link hbb.Hash.verify|verify} messages.
         * @function encode
         * @memberof hbb.Hash
         * @static
         * @param {hbb.IHash} message Hash message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Hash.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.salt != null && Object.hasOwnProperty.call(message, "salt"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.salt);
            if (message.challenge != null && Object.hasOwnProperty.call(message, "challenge"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.challenge);
            return writer;
        };

        /**
         * Decodes a Hash message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.Hash
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.Hash} Hash
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Hash.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.Hash();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.salt = reader.string();
                        break;
                    }
                case 2: {
                        message.challenge = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for Hash
         * @function getTypeUrl
         * @memberof hbb.Hash
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Hash.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.Hash";
        };

        return Hash;
    })();

    /**
     * ClipboardFormat enum.
     * @name hbb.ClipboardFormat
     * @enum {number}
     * @property {number} Text=0 Text value
     * @property {number} Rtf=1 Rtf value
     * @property {number} Html=2 Html value
     * @property {number} ImageRgba=21 ImageRgba value
     * @property {number} ImagePng=22 ImagePng value
     * @property {number} ImageSvg=23 ImageSvg value
     * @property {number} Special=31 Special value
     */
    hbb.ClipboardFormat = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "Text"] = 0;
        values[valuesById[1] = "Rtf"] = 1;
        values[valuesById[2] = "Html"] = 2;
        values[valuesById[21] = "ImageRgba"] = 21;
        values[valuesById[22] = "ImagePng"] = 22;
        values[valuesById[23] = "ImageSvg"] = 23;
        values[valuesById[31] = "Special"] = 31;
        return values;
    })();

    hbb.Clipboard = (function() {

        /**
         * Properties of a Clipboard.
         * @memberof hbb
         * @interface IClipboard
         * @property {boolean|null} [compress] Clipboard compress
         * @property {Uint8Array|null} [content] Clipboard content
         * @property {number|null} [width] Clipboard width
         * @property {number|null} [height] Clipboard height
         * @property {hbb.ClipboardFormat|null} [format] Clipboard format
         * @property {string|null} [special_name] Clipboard special_name
         */

        /**
         * Constructs a new Clipboard.
         * @memberof hbb
         * @classdesc Represents a Clipboard.
         * @implements IClipboard
         * @constructor
         * @param {hbb.IClipboard=} [properties] Properties to set
         */
        function Clipboard(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Clipboard compress.
         * @member {boolean} compress
         * @memberof hbb.Clipboard
         * @instance
         */
        Clipboard.prototype.compress = false;

        /**
         * Clipboard content.
         * @member {Uint8Array} content
         * @memberof hbb.Clipboard
         * @instance
         */
        Clipboard.prototype.content = $util.newBuffer([]);

        /**
         * Clipboard width.
         * @member {number} width
         * @memberof hbb.Clipboard
         * @instance
         */
        Clipboard.prototype.width = 0;

        /**
         * Clipboard height.
         * @member {number} height
         * @memberof hbb.Clipboard
         * @instance
         */
        Clipboard.prototype.height = 0;

        /**
         * Clipboard format.
         * @member {hbb.ClipboardFormat} format
         * @memberof hbb.Clipboard
         * @instance
         */
        Clipboard.prototype.format = 0;

        /**
         * Clipboard special_name.
         * @member {string} special_name
         * @memberof hbb.Clipboard
         * @instance
         */
        Clipboard.prototype.special_name = "";

        /**
         * Encodes the specified Clipboard message. Does not implicitly {@link hbb.Clipboard.verify|verify} messages.
         * @function encode
         * @memberof hbb.Clipboard
         * @static
         * @param {hbb.IClipboard} message Clipboard message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Clipboard.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.compress != null && Object.hasOwnProperty.call(message, "compress"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.compress);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.content);
            if (message.width != null && Object.hasOwnProperty.call(message, "width"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.width);
            if (message.height != null && Object.hasOwnProperty.call(message, "height"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.height);
            if (message.format != null && Object.hasOwnProperty.call(message, "format"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.format);
            if (message.special_name != null && Object.hasOwnProperty.call(message, "special_name"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.special_name);
            return writer;
        };

        /**
         * Decodes a Clipboard message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.Clipboard
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.Clipboard} Clipboard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Clipboard.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.Clipboard();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.compress = reader.bool();
                        break;
                    }
                case 2: {
                        message.content = reader.bytes();
                        break;
                    }
                case 3: {
                        message.width = reader.int32();
                        break;
                    }
                case 4: {
                        message.height = reader.int32();
                        break;
                    }
                case 5: {
                        message.format = reader.int32();
                        break;
                    }
                case 6: {
                        message.special_name = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for Clipboard
         * @function getTypeUrl
         * @memberof hbb.Clipboard
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Clipboard.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.Clipboard";
        };

        return Clipboard;
    })();

    hbb.MultiClipboards = (function() {

        /**
         * Properties of a MultiClipboards.
         * @memberof hbb
         * @interface IMultiClipboards
         * @property {Array.<hbb.IClipboard>|null} [clipboards] MultiClipboards clipboards
         */

        /**
         * Constructs a new MultiClipboards.
         * @memberof hbb
         * @classdesc Represents a MultiClipboards.
         * @implements IMultiClipboards
         * @constructor
         * @param {hbb.IMultiClipboards=} [properties] Properties to set
         */
        function MultiClipboards(properties) {
            this.clipboards = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MultiClipboards clipboards.
         * @member {Array.<hbb.IClipboard>} clipboards
         * @memberof hbb.MultiClipboards
         * @instance
         */
        MultiClipboards.prototype.clipboards = $util.emptyArray;

        /**
         * Encodes the specified MultiClipboards message. Does not implicitly {@link hbb.MultiClipboards.verify|verify} messages.
         * @function encode
         * @memberof hbb.MultiClipboards
         * @static
         * @param {hbb.IMultiClipboards} message MultiClipboards message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MultiClipboards.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.clipboards != null && message.clipboards.length)
                for (let i = 0; i < message.clipboards.length; ++i)
                    $root.hbb.Clipboard.encode(message.clipboards[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a MultiClipboards message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.MultiClipboards
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.MultiClipboards} MultiClipboards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MultiClipboards.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.MultiClipboards();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        if (!(message.clipboards && message.clipboards.length))
                            message.clipboards = [];
                        message.clipboards.push($root.hbb.Clipboard.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for MultiClipboards
         * @function getTypeUrl
         * @memberof hbb.MultiClipboards
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        MultiClipboards.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.MultiClipboards";
        };

        return MultiClipboards;
    })();

    /**
     * FileType enum.
     * @name hbb.FileType
     * @enum {number}
     * @property {number} Dir=0 Dir value
     * @property {number} DirLink=2 DirLink value
     * @property {number} DirDrive=3 DirDrive value
     * @property {number} File=4 File value
     * @property {number} FileLink=5 FileLink value
     */
    hbb.FileType = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "Dir"] = 0;
        values[valuesById[2] = "DirLink"] = 2;
        values[valuesById[3] = "DirDrive"] = 3;
        values[valuesById[4] = "File"] = 4;
        values[valuesById[5] = "FileLink"] = 5;
        return values;
    })();

    hbb.FileEntry = (function() {

        /**
         * Properties of a FileEntry.
         * @memberof hbb
         * @interface IFileEntry
         * @property {hbb.FileType|null} [entry_type] FileEntry entry_type
         * @property {string|null} [name] FileEntry name
         * @property {boolean|null} [is_hidden] FileEntry is_hidden
         * @property {number|null} [size] FileEntry size
         * @property {number|null} [modified_time] FileEntry modified_time
         */

        /**
         * Constructs a new FileEntry.
         * @memberof hbb
         * @classdesc Represents a FileEntry.
         * @implements IFileEntry
         * @constructor
         * @param {hbb.IFileEntry=} [properties] Properties to set
         */
        function FileEntry(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileEntry entry_type.
         * @member {hbb.FileType} entry_type
         * @memberof hbb.FileEntry
         * @instance
         */
        FileEntry.prototype.entry_type = 0;

        /**
         * FileEntry name.
         * @member {string} name
         * @memberof hbb.FileEntry
         * @instance
         */
        FileEntry.prototype.name = "";

        /**
         * FileEntry is_hidden.
         * @member {boolean} is_hidden
         * @memberof hbb.FileEntry
         * @instance
         */
        FileEntry.prototype.is_hidden = false;

        /**
         * FileEntry size.
         * @member {number} size
         * @memberof hbb.FileEntry
         * @instance
         */
        FileEntry.prototype.size = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * FileEntry modified_time.
         * @member {number} modified_time
         * @memberof hbb.FileEntry
         * @instance
         */
        FileEntry.prototype.modified_time = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Encodes the specified FileEntry message. Does not implicitly {@link hbb.FileEntry.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileEntry
         * @static
         * @param {hbb.IFileEntry} message FileEntry message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileEntry.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.entry_type != null && Object.hasOwnProperty.call(message, "entry_type"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.entry_type);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
            if (message.is_hidden != null && Object.hasOwnProperty.call(message, "is_hidden"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.is_hidden);
            if (message.size != null && Object.hasOwnProperty.call(message, "size"))
                writer.uint32(/* id 4, wireType 0 =*/32).uint64(message.size);
            if (message.modified_time != null && Object.hasOwnProperty.call(message, "modified_time"))
                writer.uint32(/* id 5, wireType 0 =*/40).uint64(message.modified_time);
            return writer;
        };

        /**
         * Decodes a FileEntry message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileEntry
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileEntry} FileEntry
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileEntry.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileEntry();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.entry_type = reader.int32();
                        break;
                    }
                case 2: {
                        message.name = reader.string();
                        break;
                    }
                case 3: {
                        message.is_hidden = reader.bool();
                        break;
                    }
                case 4: {
                        message.size = reader.uint64();
                        break;
                    }
                case 5: {
                        message.modified_time = reader.uint64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileEntry
         * @function getTypeUrl
         * @memberof hbb.FileEntry
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileEntry.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileEntry";
        };

        return FileEntry;
    })();

    hbb.FileDirectory = (function() {

        /**
         * Properties of a FileDirectory.
         * @memberof hbb
         * @interface IFileDirectory
         * @property {number|null} [id] FileDirectory id
         * @property {string|null} [path] FileDirectory path
         * @property {Array.<hbb.IFileEntry>|null} [entries] FileDirectory entries
         */

        /**
         * Constructs a new FileDirectory.
         * @memberof hbb
         * @classdesc Represents a FileDirectory.
         * @implements IFileDirectory
         * @constructor
         * @param {hbb.IFileDirectory=} [properties] Properties to set
         */
        function FileDirectory(properties) {
            this.entries = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileDirectory id.
         * @member {number} id
         * @memberof hbb.FileDirectory
         * @instance
         */
        FileDirectory.prototype.id = 0;

        /**
         * FileDirectory path.
         * @member {string} path
         * @memberof hbb.FileDirectory
         * @instance
         */
        FileDirectory.prototype.path = "";

        /**
         * FileDirectory entries.
         * @member {Array.<hbb.IFileEntry>} entries
         * @memberof hbb.FileDirectory
         * @instance
         */
        FileDirectory.prototype.entries = $util.emptyArray;

        /**
         * Encodes the specified FileDirectory message. Does not implicitly {@link hbb.FileDirectory.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileDirectory
         * @static
         * @param {hbb.IFileDirectory} message FileDirectory message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileDirectory.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.path);
            if (message.entries != null && message.entries.length)
                for (let i = 0; i < message.entries.length; ++i)
                    $root.hbb.FileEntry.encode(message.entries[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a FileDirectory message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileDirectory
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileDirectory} FileDirectory
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileDirectory.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileDirectory();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int32();
                        break;
                    }
                case 2: {
                        message.path = reader.string();
                        break;
                    }
                case 3: {
                        if (!(message.entries && message.entries.length))
                            message.entries = [];
                        message.entries.push($root.hbb.FileEntry.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileDirectory
         * @function getTypeUrl
         * @memberof hbb.FileDirectory
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileDirectory.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileDirectory";
        };

        return FileDirectory;
    })();

    hbb.ReadDir = (function() {

        /**
         * Properties of a ReadDir.
         * @memberof hbb
         * @interface IReadDir
         * @property {string|null} [path] ReadDir path
         * @property {boolean|null} [include_hidden] ReadDir include_hidden
         */

        /**
         * Constructs a new ReadDir.
         * @memberof hbb
         * @classdesc Represents a ReadDir.
         * @implements IReadDir
         * @constructor
         * @param {hbb.IReadDir=} [properties] Properties to set
         */
        function ReadDir(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ReadDir path.
         * @member {string} path
         * @memberof hbb.ReadDir
         * @instance
         */
        ReadDir.prototype.path = "";

        /**
         * ReadDir include_hidden.
         * @member {boolean} include_hidden
         * @memberof hbb.ReadDir
         * @instance
         */
        ReadDir.prototype.include_hidden = false;

        /**
         * Encodes the specified ReadDir message. Does not implicitly {@link hbb.ReadDir.verify|verify} messages.
         * @function encode
         * @memberof hbb.ReadDir
         * @static
         * @param {hbb.IReadDir} message ReadDir message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ReadDir.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.include_hidden != null && Object.hasOwnProperty.call(message, "include_hidden"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.include_hidden);
            return writer;
        };

        /**
         * Decodes a ReadDir message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ReadDir
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ReadDir} ReadDir
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ReadDir.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ReadDir();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        message.include_hidden = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ReadDir
         * @function getTypeUrl
         * @memberof hbb.ReadDir
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ReadDir.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ReadDir";
        };

        return ReadDir;
    })();

    hbb.ReadEmptyDirs = (function() {

        /**
         * Properties of a ReadEmptyDirs.
         * @memberof hbb
         * @interface IReadEmptyDirs
         * @property {string|null} [path] ReadEmptyDirs path
         * @property {boolean|null} [include_hidden] ReadEmptyDirs include_hidden
         */

        /**
         * Constructs a new ReadEmptyDirs.
         * @memberof hbb
         * @classdesc Represents a ReadEmptyDirs.
         * @implements IReadEmptyDirs
         * @constructor
         * @param {hbb.IReadEmptyDirs=} [properties] Properties to set
         */
        function ReadEmptyDirs(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ReadEmptyDirs path.
         * @member {string} path
         * @memberof hbb.ReadEmptyDirs
         * @instance
         */
        ReadEmptyDirs.prototype.path = "";

        /**
         * ReadEmptyDirs include_hidden.
         * @member {boolean} include_hidden
         * @memberof hbb.ReadEmptyDirs
         * @instance
         */
        ReadEmptyDirs.prototype.include_hidden = false;

        /**
         * Encodes the specified ReadEmptyDirs message. Does not implicitly {@link hbb.ReadEmptyDirs.verify|verify} messages.
         * @function encode
         * @memberof hbb.ReadEmptyDirs
         * @static
         * @param {hbb.IReadEmptyDirs} message ReadEmptyDirs message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ReadEmptyDirs.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.include_hidden != null && Object.hasOwnProperty.call(message, "include_hidden"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.include_hidden);
            return writer;
        };

        /**
         * Decodes a ReadEmptyDirs message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ReadEmptyDirs
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ReadEmptyDirs} ReadEmptyDirs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ReadEmptyDirs.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ReadEmptyDirs();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        message.include_hidden = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ReadEmptyDirs
         * @function getTypeUrl
         * @memberof hbb.ReadEmptyDirs
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ReadEmptyDirs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ReadEmptyDirs";
        };

        return ReadEmptyDirs;
    })();

    hbb.ReadEmptyDirsResponse = (function() {

        /**
         * Properties of a ReadEmptyDirsResponse.
         * @memberof hbb
         * @interface IReadEmptyDirsResponse
         * @property {string|null} [path] ReadEmptyDirsResponse path
         * @property {Array.<hbb.IFileDirectory>|null} [empty_dirs] ReadEmptyDirsResponse empty_dirs
         */

        /**
         * Constructs a new ReadEmptyDirsResponse.
         * @memberof hbb
         * @classdesc Represents a ReadEmptyDirsResponse.
         * @implements IReadEmptyDirsResponse
         * @constructor
         * @param {hbb.IReadEmptyDirsResponse=} [properties] Properties to set
         */
        function ReadEmptyDirsResponse(properties) {
            this.empty_dirs = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ReadEmptyDirsResponse path.
         * @member {string} path
         * @memberof hbb.ReadEmptyDirsResponse
         * @instance
         */
        ReadEmptyDirsResponse.prototype.path = "";

        /**
         * ReadEmptyDirsResponse empty_dirs.
         * @member {Array.<hbb.IFileDirectory>} empty_dirs
         * @memberof hbb.ReadEmptyDirsResponse
         * @instance
         */
        ReadEmptyDirsResponse.prototype.empty_dirs = $util.emptyArray;

        /**
         * Encodes the specified ReadEmptyDirsResponse message. Does not implicitly {@link hbb.ReadEmptyDirsResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.ReadEmptyDirsResponse
         * @static
         * @param {hbb.IReadEmptyDirsResponse} message ReadEmptyDirsResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ReadEmptyDirsResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.empty_dirs != null && message.empty_dirs.length)
                for (let i = 0; i < message.empty_dirs.length; ++i)
                    $root.hbb.FileDirectory.encode(message.empty_dirs[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a ReadEmptyDirsResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ReadEmptyDirsResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ReadEmptyDirsResponse} ReadEmptyDirsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ReadEmptyDirsResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ReadEmptyDirsResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        if (!(message.empty_dirs && message.empty_dirs.length))
                            message.empty_dirs = [];
                        message.empty_dirs.push($root.hbb.FileDirectory.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ReadEmptyDirsResponse
         * @function getTypeUrl
         * @memberof hbb.ReadEmptyDirsResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ReadEmptyDirsResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ReadEmptyDirsResponse";
        };

        return ReadEmptyDirsResponse;
    })();

    hbb.ReadAllFiles = (function() {

        /**
         * Properties of a ReadAllFiles.
         * @memberof hbb
         * @interface IReadAllFiles
         * @property {number|null} [id] ReadAllFiles id
         * @property {string|null} [path] ReadAllFiles path
         * @property {boolean|null} [include_hidden] ReadAllFiles include_hidden
         */

        /**
         * Constructs a new ReadAllFiles.
         * @memberof hbb
         * @classdesc Represents a ReadAllFiles.
         * @implements IReadAllFiles
         * @constructor
         * @param {hbb.IReadAllFiles=} [properties] Properties to set
         */
        function ReadAllFiles(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ReadAllFiles id.
         * @member {number} id
         * @memberof hbb.ReadAllFiles
         * @instance
         */
        ReadAllFiles.prototype.id = 0;

        /**
         * ReadAllFiles path.
         * @member {string} path
         * @memberof hbb.ReadAllFiles
         * @instance
         */
        ReadAllFiles.prototype.path = "";

        /**
         * ReadAllFiles include_hidden.
         * @member {boolean} include_hidden
         * @memberof hbb.ReadAllFiles
         * @instance
         */
        ReadAllFiles.prototype.include_hidden = false;

        /**
         * Encodes the specified ReadAllFiles message. Does not implicitly {@link hbb.ReadAllFiles.verify|verify} messages.
         * @function encode
         * @memberof hbb.ReadAllFiles
         * @static
         * @param {hbb.IReadAllFiles} message ReadAllFiles message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ReadAllFiles.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.path);
            if (message.include_hidden != null && Object.hasOwnProperty.call(message, "include_hidden"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.include_hidden);
            return writer;
        };

        /**
         * Decodes a ReadAllFiles message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ReadAllFiles
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ReadAllFiles} ReadAllFiles
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ReadAllFiles.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ReadAllFiles();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int32();
                        break;
                    }
                case 2: {
                        message.path = reader.string();
                        break;
                    }
                case 3: {
                        message.include_hidden = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ReadAllFiles
         * @function getTypeUrl
         * @memberof hbb.ReadAllFiles
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ReadAllFiles.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ReadAllFiles";
        };

        return ReadAllFiles;
    })();

    hbb.FileRename = (function() {

        /**
         * Properties of a FileRename.
         * @memberof hbb
         * @interface IFileRename
         * @property {number|null} [id] FileRename id
         * @property {string|null} [path] FileRename path
         * @property {string|null} [new_name] FileRename new_name
         */

        /**
         * Constructs a new FileRename.
         * @memberof hbb
         * @classdesc Represents a FileRename.
         * @implements IFileRename
         * @constructor
         * @param {hbb.IFileRename=} [properties] Properties to set
         */
        function FileRename(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileRename id.
         * @member {number} id
         * @memberof hbb.FileRename
         * @instance
         */
        FileRename.prototype.id = 0;

        /**
         * FileRename path.
         * @member {string} path
         * @memberof hbb.FileRename
         * @instance
         */
        FileRename.prototype.path = "";

        /**
         * FileRename new_name.
         * @member {string} new_name
         * @memberof hbb.FileRename
         * @instance
         */
        FileRename.prototype.new_name = "";

        /**
         * Encodes the specified FileRename message. Does not implicitly {@link hbb.FileRename.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileRename
         * @static
         * @param {hbb.IFileRename} message FileRename message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileRename.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.path);
            if (message.new_name != null && Object.hasOwnProperty.call(message, "new_name"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.new_name);
            return writer;
        };

        /**
         * Decodes a FileRename message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileRename
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileRename} FileRename
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileRename.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileRename();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int32();
                        break;
                    }
                case 2: {
                        message.path = reader.string();
                        break;
                    }
                case 3: {
                        message.new_name = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileRename
         * @function getTypeUrl
         * @memberof hbb.FileRename
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileRename.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileRename";
        };

        return FileRename;
    })();

    hbb.FileAction = (function() {

        /**
         * Properties of a FileAction.
         * @memberof hbb
         * @interface IFileAction
         * @property {hbb.IReadDir|null} [read_dir] FileAction read_dir
         * @property {hbb.IFileTransferSendRequest|null} [send] FileAction send
         * @property {hbb.IFileTransferReceiveRequest|null} [receive] FileAction receive
         * @property {hbb.IFileDirCreate|null} [create] FileAction create
         * @property {hbb.IFileRemoveDir|null} [remove_dir] FileAction remove_dir
         * @property {hbb.IFileRemoveFile|null} [remove_file] FileAction remove_file
         * @property {hbb.IReadAllFiles|null} [all_files] FileAction all_files
         * @property {hbb.IFileTransferCancel|null} [cancel] FileAction cancel
         * @property {hbb.IFileTransferSendConfirmRequest|null} [send_confirm] FileAction send_confirm
         * @property {hbb.IFileRename|null} [rename] FileAction rename
         * @property {hbb.IReadEmptyDirs|null} [read_empty_dirs] FileAction read_empty_dirs
         */

        /**
         * Constructs a new FileAction.
         * @memberof hbb
         * @classdesc Represents a FileAction.
         * @implements IFileAction
         * @constructor
         * @param {hbb.IFileAction=} [properties] Properties to set
         */
        function FileAction(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileAction read_dir.
         * @member {hbb.IReadDir|null|undefined} read_dir
         * @memberof hbb.FileAction
         * @instance
         */
        FileAction.prototype.read_dir = null;

        /**
         * FileAction send.
         * @member {hbb.IFileTransferSendRequest|null|undefined} send
         * @memberof hbb.FileAction
         * @instance
         */
        FileAction.prototype.send = null;

        /**
         * FileAction receive.
         * @member {hbb.IFileTransferReceiveRequest|null|undefined} receive
         * @memberof hbb.FileAction
         * @instance
         */
        FileAction.prototype.receive = null;

        /**
         * FileAction create.
         * @member {hbb.IFileDirCreate|null|undefined} create
         * @memberof hbb.FileAction
         * @instance
         */
        FileAction.prototype.create = null;

        /**
         * FileAction remove_dir.
         * @member {hbb.IFileRemoveDir|null|undefined} remove_dir
         * @memberof hbb.FileAction
         * @instance
         */
        FileAction.prototype.remove_dir = null;

        /**
         * FileAction remove_file.
         * @member {hbb.IFileRemoveFile|null|undefined} remove_file
         * @memberof hbb.FileAction
         * @instance
         */
        FileAction.prototype.remove_file = null;

        /**
         * FileAction all_files.
         * @member {hbb.IReadAllFiles|null|undefined} all_files
         * @memberof hbb.FileAction
         * @instance
         */
        FileAction.prototype.all_files = null;

        /**
         * FileAction cancel.
         * @member {hbb.IFileTransferCancel|null|undefined} cancel
         * @memberof hbb.FileAction
         * @instance
         */
        FileAction.prototype.cancel = null;

        /**
         * FileAction send_confirm.
         * @member {hbb.IFileTransferSendConfirmRequest|null|undefined} send_confirm
         * @memberof hbb.FileAction
         * @instance
         */
        FileAction.prototype.send_confirm = null;

        /**
         * FileAction rename.
         * @member {hbb.IFileRename|null|undefined} rename
         * @memberof hbb.FileAction
         * @instance
         */
        FileAction.prototype.rename = null;

        /**
         * FileAction read_empty_dirs.
         * @member {hbb.IReadEmptyDirs|null|undefined} read_empty_dirs
         * @memberof hbb.FileAction
         * @instance
         */
        FileAction.prototype.read_empty_dirs = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * FileAction union.
         * @member {"read_dir"|"send"|"receive"|"create"|"remove_dir"|"remove_file"|"all_files"|"cancel"|"send_confirm"|"rename"|"read_empty_dirs"|undefined} union
         * @memberof hbb.FileAction
         * @instance
         */
        Object.defineProperty(FileAction.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["read_dir", "send", "receive", "create", "remove_dir", "remove_file", "all_files", "cancel", "send_confirm", "rename", "read_empty_dirs"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified FileAction message. Does not implicitly {@link hbb.FileAction.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileAction
         * @static
         * @param {hbb.IFileAction} message FileAction message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileAction.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.read_dir != null && Object.hasOwnProperty.call(message, "read_dir"))
                $root.hbb.ReadDir.encode(message.read_dir, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            if (message.send != null && Object.hasOwnProperty.call(message, "send"))
                $root.hbb.FileTransferSendRequest.encode(message.send, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.receive != null && Object.hasOwnProperty.call(message, "receive"))
                $root.hbb.FileTransferReceiveRequest.encode(message.receive, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            if (message.create != null && Object.hasOwnProperty.call(message, "create"))
                $root.hbb.FileDirCreate.encode(message.create, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
            if (message.remove_dir != null && Object.hasOwnProperty.call(message, "remove_dir"))
                $root.hbb.FileRemoveDir.encode(message.remove_dir, writer.uint32(/* id 5, wireType 2 =*/42).fork(), q + 1).ldelim();
            if (message.remove_file != null && Object.hasOwnProperty.call(message, "remove_file"))
                $root.hbb.FileRemoveFile.encode(message.remove_file, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
            if (message.all_files != null && Object.hasOwnProperty.call(message, "all_files"))
                $root.hbb.ReadAllFiles.encode(message.all_files, writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
            if (message.cancel != null && Object.hasOwnProperty.call(message, "cancel"))
                $root.hbb.FileTransferCancel.encode(message.cancel, writer.uint32(/* id 8, wireType 2 =*/66).fork(), q + 1).ldelim();
            if (message.send_confirm != null && Object.hasOwnProperty.call(message, "send_confirm"))
                $root.hbb.FileTransferSendConfirmRequest.encode(message.send_confirm, writer.uint32(/* id 9, wireType 2 =*/74).fork(), q + 1).ldelim();
            if (message.rename != null && Object.hasOwnProperty.call(message, "rename"))
                $root.hbb.FileRename.encode(message.rename, writer.uint32(/* id 10, wireType 2 =*/82).fork(), q + 1).ldelim();
            if (message.read_empty_dirs != null && Object.hasOwnProperty.call(message, "read_empty_dirs"))
                $root.hbb.ReadEmptyDirs.encode(message.read_empty_dirs, writer.uint32(/* id 11, wireType 2 =*/90).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a FileAction message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileAction
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileAction} FileAction
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileAction.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileAction();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.read_dir = $root.hbb.ReadDir.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        message.send = $root.hbb.FileTransferSendRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.receive = $root.hbb.FileTransferReceiveRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        message.create = $root.hbb.FileDirCreate.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 5: {
                        message.remove_dir = $root.hbb.FileRemoveDir.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 6: {
                        message.remove_file = $root.hbb.FileRemoveFile.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 7: {
                        message.all_files = $root.hbb.ReadAllFiles.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 8: {
                        message.cancel = $root.hbb.FileTransferCancel.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 9: {
                        message.send_confirm = $root.hbb.FileTransferSendConfirmRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 10: {
                        message.rename = $root.hbb.FileRename.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 11: {
                        message.read_empty_dirs = $root.hbb.ReadEmptyDirs.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileAction
         * @function getTypeUrl
         * @memberof hbb.FileAction
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileAction.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileAction";
        };

        return FileAction;
    })();

    hbb.FileTransferCancel = (function() {

        /**
         * Properties of a FileTransferCancel.
         * @memberof hbb
         * @interface IFileTransferCancel
         * @property {number|null} [id] FileTransferCancel id
         */

        /**
         * Constructs a new FileTransferCancel.
         * @memberof hbb
         * @classdesc Represents a FileTransferCancel.
         * @implements IFileTransferCancel
         * @constructor
         * @param {hbb.IFileTransferCancel=} [properties] Properties to set
         */
        function FileTransferCancel(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileTransferCancel id.
         * @member {number} id
         * @memberof hbb.FileTransferCancel
         * @instance
         */
        FileTransferCancel.prototype.id = 0;

        /**
         * Encodes the specified FileTransferCancel message. Does not implicitly {@link hbb.FileTransferCancel.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileTransferCancel
         * @static
         * @param {hbb.IFileTransferCancel} message FileTransferCancel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileTransferCancel.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            return writer;
        };

        /**
         * Decodes a FileTransferCancel message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileTransferCancel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileTransferCancel} FileTransferCancel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileTransferCancel.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileTransferCancel();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileTransferCancel
         * @function getTypeUrl
         * @memberof hbb.FileTransferCancel
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileTransferCancel.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileTransferCancel";
        };

        return FileTransferCancel;
    })();

    hbb.FileResponse = (function() {

        /**
         * Properties of a FileResponse.
         * @memberof hbb
         * @interface IFileResponse
         * @property {hbb.IFileDirectory|null} [dir] FileResponse dir
         * @property {hbb.IFileTransferBlock|null} [block] FileResponse block
         * @property {hbb.IFileTransferError|null} [error] FileResponse error
         * @property {hbb.IFileTransferDone|null} [done] FileResponse done
         * @property {hbb.IFileTransferDigest|null} [digest] FileResponse digest
         * @property {hbb.IReadEmptyDirsResponse|null} [empty_dirs] FileResponse empty_dirs
         */

        /**
         * Constructs a new FileResponse.
         * @memberof hbb
         * @classdesc Represents a FileResponse.
         * @implements IFileResponse
         * @constructor
         * @param {hbb.IFileResponse=} [properties] Properties to set
         */
        function FileResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileResponse dir.
         * @member {hbb.IFileDirectory|null|undefined} dir
         * @memberof hbb.FileResponse
         * @instance
         */
        FileResponse.prototype.dir = null;

        /**
         * FileResponse block.
         * @member {hbb.IFileTransferBlock|null|undefined} block
         * @memberof hbb.FileResponse
         * @instance
         */
        FileResponse.prototype.block = null;

        /**
         * FileResponse error.
         * @member {hbb.IFileTransferError|null|undefined} error
         * @memberof hbb.FileResponse
         * @instance
         */
        FileResponse.prototype.error = null;

        /**
         * FileResponse done.
         * @member {hbb.IFileTransferDone|null|undefined} done
         * @memberof hbb.FileResponse
         * @instance
         */
        FileResponse.prototype.done = null;

        /**
         * FileResponse digest.
         * @member {hbb.IFileTransferDigest|null|undefined} digest
         * @memberof hbb.FileResponse
         * @instance
         */
        FileResponse.prototype.digest = null;

        /**
         * FileResponse empty_dirs.
         * @member {hbb.IReadEmptyDirsResponse|null|undefined} empty_dirs
         * @memberof hbb.FileResponse
         * @instance
         */
        FileResponse.prototype.empty_dirs = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * FileResponse union.
         * @member {"dir"|"block"|"error"|"done"|"digest"|"empty_dirs"|undefined} union
         * @memberof hbb.FileResponse
         * @instance
         */
        Object.defineProperty(FileResponse.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["dir", "block", "error", "done", "digest", "empty_dirs"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified FileResponse message. Does not implicitly {@link hbb.FileResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileResponse
         * @static
         * @param {hbb.IFileResponse} message FileResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.dir != null && Object.hasOwnProperty.call(message, "dir"))
                $root.hbb.FileDirectory.encode(message.dir, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            if (message.block != null && Object.hasOwnProperty.call(message, "block"))
                $root.hbb.FileTransferBlock.encode(message.block, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.error != null && Object.hasOwnProperty.call(message, "error"))
                $root.hbb.FileTransferError.encode(message.error, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            if (message.done != null && Object.hasOwnProperty.call(message, "done"))
                $root.hbb.FileTransferDone.encode(message.done, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
            if (message.digest != null && Object.hasOwnProperty.call(message, "digest"))
                $root.hbb.FileTransferDigest.encode(message.digest, writer.uint32(/* id 5, wireType 2 =*/42).fork(), q + 1).ldelim();
            if (message.empty_dirs != null && Object.hasOwnProperty.call(message, "empty_dirs"))
                $root.hbb.ReadEmptyDirsResponse.encode(message.empty_dirs, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a FileResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileResponse} FileResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.dir = $root.hbb.FileDirectory.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        message.block = $root.hbb.FileTransferBlock.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.error = $root.hbb.FileTransferError.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        message.done = $root.hbb.FileTransferDone.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 5: {
                        message.digest = $root.hbb.FileTransferDigest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 6: {
                        message.empty_dirs = $root.hbb.ReadEmptyDirsResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileResponse
         * @function getTypeUrl
         * @memberof hbb.FileResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileResponse";
        };

        return FileResponse;
    })();

    hbb.FileTransferDigest = (function() {

        /**
         * Properties of a FileTransferDigest.
         * @memberof hbb
         * @interface IFileTransferDigest
         * @property {number|null} [id] FileTransferDigest id
         * @property {number|null} [file_num] FileTransferDigest file_num
         * @property {number|null} [last_modified] FileTransferDigest last_modified
         * @property {number|null} [file_size] FileTransferDigest file_size
         * @property {boolean|null} [is_upload] FileTransferDigest is_upload
         * @property {boolean|null} [is_identical] FileTransferDigest is_identical
         * @property {number|null} [transferred_size] FileTransferDigest transferred_size
         * @property {boolean|null} [is_resume] FileTransferDigest is_resume
         */

        /**
         * Constructs a new FileTransferDigest.
         * @memberof hbb
         * @classdesc Represents a FileTransferDigest.
         * @implements IFileTransferDigest
         * @constructor
         * @param {hbb.IFileTransferDigest=} [properties] Properties to set
         */
        function FileTransferDigest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileTransferDigest id.
         * @member {number} id
         * @memberof hbb.FileTransferDigest
         * @instance
         */
        FileTransferDigest.prototype.id = 0;

        /**
         * FileTransferDigest file_num.
         * @member {number} file_num
         * @memberof hbb.FileTransferDigest
         * @instance
         */
        FileTransferDigest.prototype.file_num = 0;

        /**
         * FileTransferDigest last_modified.
         * @member {number} last_modified
         * @memberof hbb.FileTransferDigest
         * @instance
         */
        FileTransferDigest.prototype.last_modified = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * FileTransferDigest file_size.
         * @member {number} file_size
         * @memberof hbb.FileTransferDigest
         * @instance
         */
        FileTransferDigest.prototype.file_size = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * FileTransferDigest is_upload.
         * @member {boolean} is_upload
         * @memberof hbb.FileTransferDigest
         * @instance
         */
        FileTransferDigest.prototype.is_upload = false;

        /**
         * FileTransferDigest is_identical.
         * @member {boolean} is_identical
         * @memberof hbb.FileTransferDigest
         * @instance
         */
        FileTransferDigest.prototype.is_identical = false;

        /**
         * FileTransferDigest transferred_size.
         * @member {number} transferred_size
         * @memberof hbb.FileTransferDigest
         * @instance
         */
        FileTransferDigest.prototype.transferred_size = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * FileTransferDigest is_resume.
         * @member {boolean} is_resume
         * @memberof hbb.FileTransferDigest
         * @instance
         */
        FileTransferDigest.prototype.is_resume = false;

        /**
         * Encodes the specified FileTransferDigest message. Does not implicitly {@link hbb.FileTransferDigest.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileTransferDigest
         * @static
         * @param {hbb.IFileTransferDigest} message FileTransferDigest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileTransferDigest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.file_num != null && Object.hasOwnProperty.call(message, "file_num"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.file_num);
            if (message.last_modified != null && Object.hasOwnProperty.call(message, "last_modified"))
                writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.last_modified);
            if (message.file_size != null && Object.hasOwnProperty.call(message, "file_size"))
                writer.uint32(/* id 4, wireType 0 =*/32).uint64(message.file_size);
            if (message.is_upload != null && Object.hasOwnProperty.call(message, "is_upload"))
                writer.uint32(/* id 5, wireType 0 =*/40).bool(message.is_upload);
            if (message.is_identical != null && Object.hasOwnProperty.call(message, "is_identical"))
                writer.uint32(/* id 6, wireType 0 =*/48).bool(message.is_identical);
            if (message.transferred_size != null && Object.hasOwnProperty.call(message, "transferred_size"))
                writer.uint32(/* id 7, wireType 0 =*/56).uint64(message.transferred_size);
            if (message.is_resume != null && Object.hasOwnProperty.call(message, "is_resume"))
                writer.uint32(/* id 8, wireType 0 =*/64).bool(message.is_resume);
            return writer;
        };

        /**
         * Decodes a FileTransferDigest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileTransferDigest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileTransferDigest} FileTransferDigest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileTransferDigest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileTransferDigest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int32();
                        break;
                    }
                case 2: {
                        message.file_num = reader.sint32();
                        break;
                    }
                case 3: {
                        message.last_modified = reader.uint64();
                        break;
                    }
                case 4: {
                        message.file_size = reader.uint64();
                        break;
                    }
                case 5: {
                        message.is_upload = reader.bool();
                        break;
                    }
                case 6: {
                        message.is_identical = reader.bool();
                        break;
                    }
                case 7: {
                        message.transferred_size = reader.uint64();
                        break;
                    }
                case 8: {
                        message.is_resume = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileTransferDigest
         * @function getTypeUrl
         * @memberof hbb.FileTransferDigest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileTransferDigest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileTransferDigest";
        };

        return FileTransferDigest;
    })();

    hbb.FileTransferBlock = (function() {

        /**
         * Properties of a FileTransferBlock.
         * @memberof hbb
         * @interface IFileTransferBlock
         * @property {number|null} [id] FileTransferBlock id
         * @property {number|null} [file_num] FileTransferBlock file_num
         * @property {Uint8Array|null} [data] FileTransferBlock data
         * @property {boolean|null} [compressed] FileTransferBlock compressed
         * @property {number|null} [blk_id] FileTransferBlock blk_id
         */

        /**
         * Constructs a new FileTransferBlock.
         * @memberof hbb
         * @classdesc Represents a FileTransferBlock.
         * @implements IFileTransferBlock
         * @constructor
         * @param {hbb.IFileTransferBlock=} [properties] Properties to set
         */
        function FileTransferBlock(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileTransferBlock id.
         * @member {number} id
         * @memberof hbb.FileTransferBlock
         * @instance
         */
        FileTransferBlock.prototype.id = 0;

        /**
         * FileTransferBlock file_num.
         * @member {number} file_num
         * @memberof hbb.FileTransferBlock
         * @instance
         */
        FileTransferBlock.prototype.file_num = 0;

        /**
         * FileTransferBlock data.
         * @member {Uint8Array} data
         * @memberof hbb.FileTransferBlock
         * @instance
         */
        FileTransferBlock.prototype.data = $util.newBuffer([]);

        /**
         * FileTransferBlock compressed.
         * @member {boolean} compressed
         * @memberof hbb.FileTransferBlock
         * @instance
         */
        FileTransferBlock.prototype.compressed = false;

        /**
         * FileTransferBlock blk_id.
         * @member {number} blk_id
         * @memberof hbb.FileTransferBlock
         * @instance
         */
        FileTransferBlock.prototype.blk_id = 0;

        /**
         * Encodes the specified FileTransferBlock message. Does not implicitly {@link hbb.FileTransferBlock.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileTransferBlock
         * @static
         * @param {hbb.IFileTransferBlock} message FileTransferBlock message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileTransferBlock.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.file_num != null && Object.hasOwnProperty.call(message, "file_num"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.file_num);
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.data);
            if (message.compressed != null && Object.hasOwnProperty.call(message, "compressed"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.compressed);
            if (message.blk_id != null && Object.hasOwnProperty.call(message, "blk_id"))
                writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.blk_id);
            return writer;
        };

        /**
         * Decodes a FileTransferBlock message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileTransferBlock
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileTransferBlock} FileTransferBlock
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileTransferBlock.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileTransferBlock();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int32();
                        break;
                    }
                case 2: {
                        message.file_num = reader.sint32();
                        break;
                    }
                case 3: {
                        message.data = reader.bytes();
                        break;
                    }
                case 4: {
                        message.compressed = reader.bool();
                        break;
                    }
                case 5: {
                        message.blk_id = reader.uint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileTransferBlock
         * @function getTypeUrl
         * @memberof hbb.FileTransferBlock
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileTransferBlock.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileTransferBlock";
        };

        return FileTransferBlock;
    })();

    hbb.FileTransferError = (function() {

        /**
         * Properties of a FileTransferError.
         * @memberof hbb
         * @interface IFileTransferError
         * @property {number|null} [id] FileTransferError id
         * @property {string|null} [error] FileTransferError error
         * @property {number|null} [file_num] FileTransferError file_num
         */

        /**
         * Constructs a new FileTransferError.
         * @memberof hbb
         * @classdesc Represents a FileTransferError.
         * @implements IFileTransferError
         * @constructor
         * @param {hbb.IFileTransferError=} [properties] Properties to set
         */
        function FileTransferError(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileTransferError id.
         * @member {number} id
         * @memberof hbb.FileTransferError
         * @instance
         */
        FileTransferError.prototype.id = 0;

        /**
         * FileTransferError error.
         * @member {string} error
         * @memberof hbb.FileTransferError
         * @instance
         */
        FileTransferError.prototype.error = "";

        /**
         * FileTransferError file_num.
         * @member {number} file_num
         * @memberof hbb.FileTransferError
         * @instance
         */
        FileTransferError.prototype.file_num = 0;

        /**
         * Encodes the specified FileTransferError message. Does not implicitly {@link hbb.FileTransferError.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileTransferError
         * @static
         * @param {hbb.IFileTransferError} message FileTransferError message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileTransferError.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.error != null && Object.hasOwnProperty.call(message, "error"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.error);
            if (message.file_num != null && Object.hasOwnProperty.call(message, "file_num"))
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.file_num);
            return writer;
        };

        /**
         * Decodes a FileTransferError message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileTransferError
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileTransferError} FileTransferError
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileTransferError.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileTransferError();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int32();
                        break;
                    }
                case 2: {
                        message.error = reader.string();
                        break;
                    }
                case 3: {
                        message.file_num = reader.sint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileTransferError
         * @function getTypeUrl
         * @memberof hbb.FileTransferError
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileTransferError.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileTransferError";
        };

        return FileTransferError;
    })();

    hbb.FileTransferSendRequest = (function() {

        /**
         * Properties of a FileTransferSendRequest.
         * @memberof hbb
         * @interface IFileTransferSendRequest
         * @property {number|null} [id] FileTransferSendRequest id
         * @property {string|null} [path] FileTransferSendRequest path
         * @property {boolean|null} [include_hidden] FileTransferSendRequest include_hidden
         * @property {number|null} [file_num] FileTransferSendRequest file_num
         * @property {hbb.FileTransferSendRequest.FileType|null} [file_type] FileTransferSendRequest file_type
         */

        /**
         * Constructs a new FileTransferSendRequest.
         * @memberof hbb
         * @classdesc Represents a FileTransferSendRequest.
         * @implements IFileTransferSendRequest
         * @constructor
         * @param {hbb.IFileTransferSendRequest=} [properties] Properties to set
         */
        function FileTransferSendRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileTransferSendRequest id.
         * @member {number} id
         * @memberof hbb.FileTransferSendRequest
         * @instance
         */
        FileTransferSendRequest.prototype.id = 0;

        /**
         * FileTransferSendRequest path.
         * @member {string} path
         * @memberof hbb.FileTransferSendRequest
         * @instance
         */
        FileTransferSendRequest.prototype.path = "";

        /**
         * FileTransferSendRequest include_hidden.
         * @member {boolean} include_hidden
         * @memberof hbb.FileTransferSendRequest
         * @instance
         */
        FileTransferSendRequest.prototype.include_hidden = false;

        /**
         * FileTransferSendRequest file_num.
         * @member {number} file_num
         * @memberof hbb.FileTransferSendRequest
         * @instance
         */
        FileTransferSendRequest.prototype.file_num = 0;

        /**
         * FileTransferSendRequest file_type.
         * @member {hbb.FileTransferSendRequest.FileType} file_type
         * @memberof hbb.FileTransferSendRequest
         * @instance
         */
        FileTransferSendRequest.prototype.file_type = 0;

        /**
         * Encodes the specified FileTransferSendRequest message. Does not implicitly {@link hbb.FileTransferSendRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileTransferSendRequest
         * @static
         * @param {hbb.IFileTransferSendRequest} message FileTransferSendRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileTransferSendRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.path);
            if (message.include_hidden != null && Object.hasOwnProperty.call(message, "include_hidden"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.include_hidden);
            if (message.file_num != null && Object.hasOwnProperty.call(message, "file_num"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.file_num);
            if (message.file_type != null && Object.hasOwnProperty.call(message, "file_type"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.file_type);
            return writer;
        };

        /**
         * Decodes a FileTransferSendRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileTransferSendRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileTransferSendRequest} FileTransferSendRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileTransferSendRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileTransferSendRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int32();
                        break;
                    }
                case 2: {
                        message.path = reader.string();
                        break;
                    }
                case 3: {
                        message.include_hidden = reader.bool();
                        break;
                    }
                case 4: {
                        message.file_num = reader.int32();
                        break;
                    }
                case 5: {
                        message.file_type = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileTransferSendRequest
         * @function getTypeUrl
         * @memberof hbb.FileTransferSendRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileTransferSendRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileTransferSendRequest";
        };

        /**
         * FileType enum.
         * @name hbb.FileTransferSendRequest.FileType
         * @enum {number}
         * @property {number} Generic=0 Generic value
         * @property {number} Printer=1 Printer value
         */
        FileTransferSendRequest.FileType = (function() {
            const valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "Generic"] = 0;
            values[valuesById[1] = "Printer"] = 1;
            return values;
        })();

        return FileTransferSendRequest;
    })();

    hbb.FileTransferSendConfirmRequest = (function() {

        /**
         * Properties of a FileTransferSendConfirmRequest.
         * @memberof hbb
         * @interface IFileTransferSendConfirmRequest
         * @property {number|null} [id] FileTransferSendConfirmRequest id
         * @property {number|null} [file_num] FileTransferSendConfirmRequest file_num
         * @property {boolean|null} [skip] FileTransferSendConfirmRequest skip
         * @property {number|null} [offset_blk] FileTransferSendConfirmRequest offset_blk
         */

        /**
         * Constructs a new FileTransferSendConfirmRequest.
         * @memberof hbb
         * @classdesc Represents a FileTransferSendConfirmRequest.
         * @implements IFileTransferSendConfirmRequest
         * @constructor
         * @param {hbb.IFileTransferSendConfirmRequest=} [properties] Properties to set
         */
        function FileTransferSendConfirmRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileTransferSendConfirmRequest id.
         * @member {number} id
         * @memberof hbb.FileTransferSendConfirmRequest
         * @instance
         */
        FileTransferSendConfirmRequest.prototype.id = 0;

        /**
         * FileTransferSendConfirmRequest file_num.
         * @member {number} file_num
         * @memberof hbb.FileTransferSendConfirmRequest
         * @instance
         */
        FileTransferSendConfirmRequest.prototype.file_num = 0;

        /**
         * FileTransferSendConfirmRequest skip.
         * @member {boolean|null|undefined} skip
         * @memberof hbb.FileTransferSendConfirmRequest
         * @instance
         */
        FileTransferSendConfirmRequest.prototype.skip = null;

        /**
         * FileTransferSendConfirmRequest offset_blk.
         * @member {number|null|undefined} offset_blk
         * @memberof hbb.FileTransferSendConfirmRequest
         * @instance
         */
        FileTransferSendConfirmRequest.prototype.offset_blk = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * FileTransferSendConfirmRequest union.
         * @member {"skip"|"offset_blk"|undefined} union
         * @memberof hbb.FileTransferSendConfirmRequest
         * @instance
         */
        Object.defineProperty(FileTransferSendConfirmRequest.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["skip", "offset_blk"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified FileTransferSendConfirmRequest message. Does not implicitly {@link hbb.FileTransferSendConfirmRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileTransferSendConfirmRequest
         * @static
         * @param {hbb.IFileTransferSendConfirmRequest} message FileTransferSendConfirmRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileTransferSendConfirmRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.file_num != null && Object.hasOwnProperty.call(message, "file_num"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.file_num);
            if (message.skip != null && Object.hasOwnProperty.call(message, "skip"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.skip);
            if (message.offset_blk != null && Object.hasOwnProperty.call(message, "offset_blk"))
                writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.offset_blk);
            return writer;
        };

        /**
         * Decodes a FileTransferSendConfirmRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileTransferSendConfirmRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileTransferSendConfirmRequest} FileTransferSendConfirmRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileTransferSendConfirmRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileTransferSendConfirmRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int32();
                        break;
                    }
                case 2: {
                        message.file_num = reader.sint32();
                        break;
                    }
                case 3: {
                        message.skip = reader.bool();
                        break;
                    }
                case 4: {
                        message.offset_blk = reader.uint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileTransferSendConfirmRequest
         * @function getTypeUrl
         * @memberof hbb.FileTransferSendConfirmRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileTransferSendConfirmRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileTransferSendConfirmRequest";
        };

        return FileTransferSendConfirmRequest;
    })();

    hbb.FileTransferDone = (function() {

        /**
         * Properties of a FileTransferDone.
         * @memberof hbb
         * @interface IFileTransferDone
         * @property {number|null} [id] FileTransferDone id
         * @property {number|null} [file_num] FileTransferDone file_num
         */

        /**
         * Constructs a new FileTransferDone.
         * @memberof hbb
         * @classdesc Represents a FileTransferDone.
         * @implements IFileTransferDone
         * @constructor
         * @param {hbb.IFileTransferDone=} [properties] Properties to set
         */
        function FileTransferDone(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileTransferDone id.
         * @member {number} id
         * @memberof hbb.FileTransferDone
         * @instance
         */
        FileTransferDone.prototype.id = 0;

        /**
         * FileTransferDone file_num.
         * @member {number} file_num
         * @memberof hbb.FileTransferDone
         * @instance
         */
        FileTransferDone.prototype.file_num = 0;

        /**
         * Encodes the specified FileTransferDone message. Does not implicitly {@link hbb.FileTransferDone.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileTransferDone
         * @static
         * @param {hbb.IFileTransferDone} message FileTransferDone message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileTransferDone.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.file_num != null && Object.hasOwnProperty.call(message, "file_num"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.file_num);
            return writer;
        };

        /**
         * Decodes a FileTransferDone message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileTransferDone
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileTransferDone} FileTransferDone
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileTransferDone.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileTransferDone();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int32();
                        break;
                    }
                case 2: {
                        message.file_num = reader.sint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileTransferDone
         * @function getTypeUrl
         * @memberof hbb.FileTransferDone
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileTransferDone.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileTransferDone";
        };

        return FileTransferDone;
    })();

    hbb.FileTransferReceiveRequest = (function() {

        /**
         * Properties of a FileTransferReceiveRequest.
         * @memberof hbb
         * @interface IFileTransferReceiveRequest
         * @property {number|null} [id] FileTransferReceiveRequest id
         * @property {string|null} [path] FileTransferReceiveRequest path
         * @property {Array.<hbb.IFileEntry>|null} [files] FileTransferReceiveRequest files
         * @property {number|null} [file_num] FileTransferReceiveRequest file_num
         * @property {number|null} [total_size] FileTransferReceiveRequest total_size
         */

        /**
         * Constructs a new FileTransferReceiveRequest.
         * @memberof hbb
         * @classdesc Represents a FileTransferReceiveRequest.
         * @implements IFileTransferReceiveRequest
         * @constructor
         * @param {hbb.IFileTransferReceiveRequest=} [properties] Properties to set
         */
        function FileTransferReceiveRequest(properties) {
            this.files = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileTransferReceiveRequest id.
         * @member {number} id
         * @memberof hbb.FileTransferReceiveRequest
         * @instance
         */
        FileTransferReceiveRequest.prototype.id = 0;

        /**
         * FileTransferReceiveRequest path.
         * @member {string} path
         * @memberof hbb.FileTransferReceiveRequest
         * @instance
         */
        FileTransferReceiveRequest.prototype.path = "";

        /**
         * FileTransferReceiveRequest files.
         * @member {Array.<hbb.IFileEntry>} files
         * @memberof hbb.FileTransferReceiveRequest
         * @instance
         */
        FileTransferReceiveRequest.prototype.files = $util.emptyArray;

        /**
         * FileTransferReceiveRequest file_num.
         * @member {number} file_num
         * @memberof hbb.FileTransferReceiveRequest
         * @instance
         */
        FileTransferReceiveRequest.prototype.file_num = 0;

        /**
         * FileTransferReceiveRequest total_size.
         * @member {number} total_size
         * @memberof hbb.FileTransferReceiveRequest
         * @instance
         */
        FileTransferReceiveRequest.prototype.total_size = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Encodes the specified FileTransferReceiveRequest message. Does not implicitly {@link hbb.FileTransferReceiveRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileTransferReceiveRequest
         * @static
         * @param {hbb.IFileTransferReceiveRequest} message FileTransferReceiveRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileTransferReceiveRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.path);
            if (message.files != null && message.files.length)
                for (let i = 0; i < message.files.length; ++i)
                    $root.hbb.FileEntry.encode(message.files[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            if (message.file_num != null && Object.hasOwnProperty.call(message, "file_num"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.file_num);
            if (message.total_size != null && Object.hasOwnProperty.call(message, "total_size"))
                writer.uint32(/* id 5, wireType 0 =*/40).uint64(message.total_size);
            return writer;
        };

        /**
         * Decodes a FileTransferReceiveRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileTransferReceiveRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileTransferReceiveRequest} FileTransferReceiveRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileTransferReceiveRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileTransferReceiveRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int32();
                        break;
                    }
                case 2: {
                        message.path = reader.string();
                        break;
                    }
                case 3: {
                        if (!(message.files && message.files.length))
                            message.files = [];
                        message.files.push($root.hbb.FileEntry.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 4: {
                        message.file_num = reader.int32();
                        break;
                    }
                case 5: {
                        message.total_size = reader.uint64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileTransferReceiveRequest
         * @function getTypeUrl
         * @memberof hbb.FileTransferReceiveRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileTransferReceiveRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileTransferReceiveRequest";
        };

        return FileTransferReceiveRequest;
    })();

    hbb.FileRemoveDir = (function() {

        /**
         * Properties of a FileRemoveDir.
         * @memberof hbb
         * @interface IFileRemoveDir
         * @property {number|null} [id] FileRemoveDir id
         * @property {string|null} [path] FileRemoveDir path
         * @property {boolean|null} [recursive] FileRemoveDir recursive
         */

        /**
         * Constructs a new FileRemoveDir.
         * @memberof hbb
         * @classdesc Represents a FileRemoveDir.
         * @implements IFileRemoveDir
         * @constructor
         * @param {hbb.IFileRemoveDir=} [properties] Properties to set
         */
        function FileRemoveDir(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileRemoveDir id.
         * @member {number} id
         * @memberof hbb.FileRemoveDir
         * @instance
         */
        FileRemoveDir.prototype.id = 0;

        /**
         * FileRemoveDir path.
         * @member {string} path
         * @memberof hbb.FileRemoveDir
         * @instance
         */
        FileRemoveDir.prototype.path = "";

        /**
         * FileRemoveDir recursive.
         * @member {boolean} recursive
         * @memberof hbb.FileRemoveDir
         * @instance
         */
        FileRemoveDir.prototype.recursive = false;

        /**
         * Encodes the specified FileRemoveDir message. Does not implicitly {@link hbb.FileRemoveDir.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileRemoveDir
         * @static
         * @param {hbb.IFileRemoveDir} message FileRemoveDir message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileRemoveDir.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.path);
            if (message.recursive != null && Object.hasOwnProperty.call(message, "recursive"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.recursive);
            return writer;
        };

        /**
         * Decodes a FileRemoveDir message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileRemoveDir
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileRemoveDir} FileRemoveDir
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileRemoveDir.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileRemoveDir();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int32();
                        break;
                    }
                case 2: {
                        message.path = reader.string();
                        break;
                    }
                case 3: {
                        message.recursive = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileRemoveDir
         * @function getTypeUrl
         * @memberof hbb.FileRemoveDir
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileRemoveDir.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileRemoveDir";
        };

        return FileRemoveDir;
    })();

    hbb.FileRemoveFile = (function() {

        /**
         * Properties of a FileRemoveFile.
         * @memberof hbb
         * @interface IFileRemoveFile
         * @property {number|null} [id] FileRemoveFile id
         * @property {string|null} [path] FileRemoveFile path
         * @property {number|null} [file_num] FileRemoveFile file_num
         */

        /**
         * Constructs a new FileRemoveFile.
         * @memberof hbb
         * @classdesc Represents a FileRemoveFile.
         * @implements IFileRemoveFile
         * @constructor
         * @param {hbb.IFileRemoveFile=} [properties] Properties to set
         */
        function FileRemoveFile(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileRemoveFile id.
         * @member {number} id
         * @memberof hbb.FileRemoveFile
         * @instance
         */
        FileRemoveFile.prototype.id = 0;

        /**
         * FileRemoveFile path.
         * @member {string} path
         * @memberof hbb.FileRemoveFile
         * @instance
         */
        FileRemoveFile.prototype.path = "";

        /**
         * FileRemoveFile file_num.
         * @member {number} file_num
         * @memberof hbb.FileRemoveFile
         * @instance
         */
        FileRemoveFile.prototype.file_num = 0;

        /**
         * Encodes the specified FileRemoveFile message. Does not implicitly {@link hbb.FileRemoveFile.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileRemoveFile
         * @static
         * @param {hbb.IFileRemoveFile} message FileRemoveFile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileRemoveFile.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.path);
            if (message.file_num != null && Object.hasOwnProperty.call(message, "file_num"))
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.file_num);
            return writer;
        };

        /**
         * Decodes a FileRemoveFile message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileRemoveFile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileRemoveFile} FileRemoveFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileRemoveFile.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileRemoveFile();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int32();
                        break;
                    }
                case 2: {
                        message.path = reader.string();
                        break;
                    }
                case 3: {
                        message.file_num = reader.sint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileRemoveFile
         * @function getTypeUrl
         * @memberof hbb.FileRemoveFile
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileRemoveFile.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileRemoveFile";
        };

        return FileRemoveFile;
    })();

    hbb.FileDirCreate = (function() {

        /**
         * Properties of a FileDirCreate.
         * @memberof hbb
         * @interface IFileDirCreate
         * @property {number|null} [id] FileDirCreate id
         * @property {string|null} [path] FileDirCreate path
         */

        /**
         * Constructs a new FileDirCreate.
         * @memberof hbb
         * @classdesc Represents a FileDirCreate.
         * @implements IFileDirCreate
         * @constructor
         * @param {hbb.IFileDirCreate=} [properties] Properties to set
         */
        function FileDirCreate(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileDirCreate id.
         * @member {number} id
         * @memberof hbb.FileDirCreate
         * @instance
         */
        FileDirCreate.prototype.id = 0;

        /**
         * FileDirCreate path.
         * @member {string} path
         * @memberof hbb.FileDirCreate
         * @instance
         */
        FileDirCreate.prototype.path = "";

        /**
         * Encodes the specified FileDirCreate message. Does not implicitly {@link hbb.FileDirCreate.verify|verify} messages.
         * @function encode
         * @memberof hbb.FileDirCreate
         * @static
         * @param {hbb.IFileDirCreate} message FileDirCreate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileDirCreate.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.path);
            return writer;
        };

        /**
         * Decodes a FileDirCreate message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FileDirCreate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FileDirCreate} FileDirCreate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileDirCreate.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FileDirCreate();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.int32();
                        break;
                    }
                case 2: {
                        message.path = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FileDirCreate
         * @function getTypeUrl
         * @memberof hbb.FileDirCreate
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileDirCreate.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FileDirCreate";
        };

        return FileDirCreate;
    })();

    hbb.CliprdrMonitorReady = (function() {

        /**
         * Properties of a CliprdrMonitorReady.
         * @memberof hbb
         * @interface ICliprdrMonitorReady
         */

        /**
         * Constructs a new CliprdrMonitorReady.
         * @memberof hbb
         * @classdesc Represents a CliprdrMonitorReady.
         * @implements ICliprdrMonitorReady
         * @constructor
         * @param {hbb.ICliprdrMonitorReady=} [properties] Properties to set
         */
        function CliprdrMonitorReady(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Encodes the specified CliprdrMonitorReady message. Does not implicitly {@link hbb.CliprdrMonitorReady.verify|verify} messages.
         * @function encode
         * @memberof hbb.CliprdrMonitorReady
         * @static
         * @param {hbb.ICliprdrMonitorReady} message CliprdrMonitorReady message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CliprdrMonitorReady.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Decodes a CliprdrMonitorReady message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CliprdrMonitorReady
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CliprdrMonitorReady} CliprdrMonitorReady
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CliprdrMonitorReady.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CliprdrMonitorReady();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CliprdrMonitorReady
         * @function getTypeUrl
         * @memberof hbb.CliprdrMonitorReady
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CliprdrMonitorReady.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CliprdrMonitorReady";
        };

        return CliprdrMonitorReady;
    })();

    hbb.CliprdrFormat = (function() {

        /**
         * Properties of a CliprdrFormat.
         * @memberof hbb
         * @interface ICliprdrFormat
         * @property {number|null} [id] CliprdrFormat id
         * @property {string|null} [format] CliprdrFormat format
         */

        /**
         * Constructs a new CliprdrFormat.
         * @memberof hbb
         * @classdesc Represents a CliprdrFormat.
         * @implements ICliprdrFormat
         * @constructor
         * @param {hbb.ICliprdrFormat=} [properties] Properties to set
         */
        function CliprdrFormat(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CliprdrFormat id.
         * @member {number} id
         * @memberof hbb.CliprdrFormat
         * @instance
         */
        CliprdrFormat.prototype.id = 0;

        /**
         * CliprdrFormat format.
         * @member {string} format
         * @memberof hbb.CliprdrFormat
         * @instance
         */
        CliprdrFormat.prototype.format = "";

        /**
         * Encodes the specified CliprdrFormat message. Does not implicitly {@link hbb.CliprdrFormat.verify|verify} messages.
         * @function encode
         * @memberof hbb.CliprdrFormat
         * @static
         * @param {hbb.ICliprdrFormat} message CliprdrFormat message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CliprdrFormat.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.id);
            if (message.format != null && Object.hasOwnProperty.call(message, "format"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.format);
            return writer;
        };

        /**
         * Decodes a CliprdrFormat message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CliprdrFormat
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CliprdrFormat} CliprdrFormat
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CliprdrFormat.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CliprdrFormat();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 2: {
                        message.id = reader.int32();
                        break;
                    }
                case 3: {
                        message.format = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CliprdrFormat
         * @function getTypeUrl
         * @memberof hbb.CliprdrFormat
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CliprdrFormat.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CliprdrFormat";
        };

        return CliprdrFormat;
    })();

    hbb.CliprdrServerFormatList = (function() {

        /**
         * Properties of a CliprdrServerFormatList.
         * @memberof hbb
         * @interface ICliprdrServerFormatList
         * @property {Array.<hbb.ICliprdrFormat>|null} [formats] CliprdrServerFormatList formats
         */

        /**
         * Constructs a new CliprdrServerFormatList.
         * @memberof hbb
         * @classdesc Represents a CliprdrServerFormatList.
         * @implements ICliprdrServerFormatList
         * @constructor
         * @param {hbb.ICliprdrServerFormatList=} [properties] Properties to set
         */
        function CliprdrServerFormatList(properties) {
            this.formats = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CliprdrServerFormatList formats.
         * @member {Array.<hbb.ICliprdrFormat>} formats
         * @memberof hbb.CliprdrServerFormatList
         * @instance
         */
        CliprdrServerFormatList.prototype.formats = $util.emptyArray;

        /**
         * Encodes the specified CliprdrServerFormatList message. Does not implicitly {@link hbb.CliprdrServerFormatList.verify|verify} messages.
         * @function encode
         * @memberof hbb.CliprdrServerFormatList
         * @static
         * @param {hbb.ICliprdrServerFormatList} message CliprdrServerFormatList message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CliprdrServerFormatList.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.formats != null && message.formats.length)
                for (let i = 0; i < message.formats.length; ++i)
                    $root.hbb.CliprdrFormat.encode(message.formats[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a CliprdrServerFormatList message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CliprdrServerFormatList
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CliprdrServerFormatList} CliprdrServerFormatList
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CliprdrServerFormatList.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CliprdrServerFormatList();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 2: {
                        if (!(message.formats && message.formats.length))
                            message.formats = [];
                        message.formats.push($root.hbb.CliprdrFormat.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CliprdrServerFormatList
         * @function getTypeUrl
         * @memberof hbb.CliprdrServerFormatList
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CliprdrServerFormatList.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CliprdrServerFormatList";
        };

        return CliprdrServerFormatList;
    })();

    hbb.CliprdrServerFormatListResponse = (function() {

        /**
         * Properties of a CliprdrServerFormatListResponse.
         * @memberof hbb
         * @interface ICliprdrServerFormatListResponse
         * @property {number|null} [msg_flags] CliprdrServerFormatListResponse msg_flags
         */

        /**
         * Constructs a new CliprdrServerFormatListResponse.
         * @memberof hbb
         * @classdesc Represents a CliprdrServerFormatListResponse.
         * @implements ICliprdrServerFormatListResponse
         * @constructor
         * @param {hbb.ICliprdrServerFormatListResponse=} [properties] Properties to set
         */
        function CliprdrServerFormatListResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CliprdrServerFormatListResponse msg_flags.
         * @member {number} msg_flags
         * @memberof hbb.CliprdrServerFormatListResponse
         * @instance
         */
        CliprdrServerFormatListResponse.prototype.msg_flags = 0;

        /**
         * Encodes the specified CliprdrServerFormatListResponse message. Does not implicitly {@link hbb.CliprdrServerFormatListResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.CliprdrServerFormatListResponse
         * @static
         * @param {hbb.ICliprdrServerFormatListResponse} message CliprdrServerFormatListResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CliprdrServerFormatListResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.msg_flags != null && Object.hasOwnProperty.call(message, "msg_flags"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.msg_flags);
            return writer;
        };

        /**
         * Decodes a CliprdrServerFormatListResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CliprdrServerFormatListResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CliprdrServerFormatListResponse} CliprdrServerFormatListResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CliprdrServerFormatListResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CliprdrServerFormatListResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 2: {
                        message.msg_flags = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CliprdrServerFormatListResponse
         * @function getTypeUrl
         * @memberof hbb.CliprdrServerFormatListResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CliprdrServerFormatListResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CliprdrServerFormatListResponse";
        };

        return CliprdrServerFormatListResponse;
    })();

    hbb.CliprdrServerFormatDataRequest = (function() {

        /**
         * Properties of a CliprdrServerFormatDataRequest.
         * @memberof hbb
         * @interface ICliprdrServerFormatDataRequest
         * @property {number|null} [requested_format_id] CliprdrServerFormatDataRequest requested_format_id
         */

        /**
         * Constructs a new CliprdrServerFormatDataRequest.
         * @memberof hbb
         * @classdesc Represents a CliprdrServerFormatDataRequest.
         * @implements ICliprdrServerFormatDataRequest
         * @constructor
         * @param {hbb.ICliprdrServerFormatDataRequest=} [properties] Properties to set
         */
        function CliprdrServerFormatDataRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CliprdrServerFormatDataRequest requested_format_id.
         * @member {number} requested_format_id
         * @memberof hbb.CliprdrServerFormatDataRequest
         * @instance
         */
        CliprdrServerFormatDataRequest.prototype.requested_format_id = 0;

        /**
         * Encodes the specified CliprdrServerFormatDataRequest message. Does not implicitly {@link hbb.CliprdrServerFormatDataRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.CliprdrServerFormatDataRequest
         * @static
         * @param {hbb.ICliprdrServerFormatDataRequest} message CliprdrServerFormatDataRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CliprdrServerFormatDataRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.requested_format_id != null && Object.hasOwnProperty.call(message, "requested_format_id"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.requested_format_id);
            return writer;
        };

        /**
         * Decodes a CliprdrServerFormatDataRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CliprdrServerFormatDataRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CliprdrServerFormatDataRequest} CliprdrServerFormatDataRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CliprdrServerFormatDataRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CliprdrServerFormatDataRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 2: {
                        message.requested_format_id = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CliprdrServerFormatDataRequest
         * @function getTypeUrl
         * @memberof hbb.CliprdrServerFormatDataRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CliprdrServerFormatDataRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CliprdrServerFormatDataRequest";
        };

        return CliprdrServerFormatDataRequest;
    })();

    hbb.CliprdrServerFormatDataResponse = (function() {

        /**
         * Properties of a CliprdrServerFormatDataResponse.
         * @memberof hbb
         * @interface ICliprdrServerFormatDataResponse
         * @property {number|null} [msg_flags] CliprdrServerFormatDataResponse msg_flags
         * @property {Uint8Array|null} [format_data] CliprdrServerFormatDataResponse format_data
         */

        /**
         * Constructs a new CliprdrServerFormatDataResponse.
         * @memberof hbb
         * @classdesc Represents a CliprdrServerFormatDataResponse.
         * @implements ICliprdrServerFormatDataResponse
         * @constructor
         * @param {hbb.ICliprdrServerFormatDataResponse=} [properties] Properties to set
         */
        function CliprdrServerFormatDataResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CliprdrServerFormatDataResponse msg_flags.
         * @member {number} msg_flags
         * @memberof hbb.CliprdrServerFormatDataResponse
         * @instance
         */
        CliprdrServerFormatDataResponse.prototype.msg_flags = 0;

        /**
         * CliprdrServerFormatDataResponse format_data.
         * @member {Uint8Array} format_data
         * @memberof hbb.CliprdrServerFormatDataResponse
         * @instance
         */
        CliprdrServerFormatDataResponse.prototype.format_data = $util.newBuffer([]);

        /**
         * Encodes the specified CliprdrServerFormatDataResponse message. Does not implicitly {@link hbb.CliprdrServerFormatDataResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.CliprdrServerFormatDataResponse
         * @static
         * @param {hbb.ICliprdrServerFormatDataResponse} message CliprdrServerFormatDataResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CliprdrServerFormatDataResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.msg_flags != null && Object.hasOwnProperty.call(message, "msg_flags"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.msg_flags);
            if (message.format_data != null && Object.hasOwnProperty.call(message, "format_data"))
                writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.format_data);
            return writer;
        };

        /**
         * Decodes a CliprdrServerFormatDataResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CliprdrServerFormatDataResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CliprdrServerFormatDataResponse} CliprdrServerFormatDataResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CliprdrServerFormatDataResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CliprdrServerFormatDataResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 2: {
                        message.msg_flags = reader.int32();
                        break;
                    }
                case 3: {
                        message.format_data = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CliprdrServerFormatDataResponse
         * @function getTypeUrl
         * @memberof hbb.CliprdrServerFormatDataResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CliprdrServerFormatDataResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CliprdrServerFormatDataResponse";
        };

        return CliprdrServerFormatDataResponse;
    })();

    hbb.CliprdrFileContentsRequest = (function() {

        /**
         * Properties of a CliprdrFileContentsRequest.
         * @memberof hbb
         * @interface ICliprdrFileContentsRequest
         * @property {number|null} [stream_id] CliprdrFileContentsRequest stream_id
         * @property {number|null} [list_index] CliprdrFileContentsRequest list_index
         * @property {number|null} [dw_flags] CliprdrFileContentsRequest dw_flags
         * @property {number|null} [n_position_low] CliprdrFileContentsRequest n_position_low
         * @property {number|null} [n_position_high] CliprdrFileContentsRequest n_position_high
         * @property {number|null} [cb_requested] CliprdrFileContentsRequest cb_requested
         * @property {boolean|null} [have_clip_data_id] CliprdrFileContentsRequest have_clip_data_id
         * @property {number|null} [clip_data_id] CliprdrFileContentsRequest clip_data_id
         */

        /**
         * Constructs a new CliprdrFileContentsRequest.
         * @memberof hbb
         * @classdesc Represents a CliprdrFileContentsRequest.
         * @implements ICliprdrFileContentsRequest
         * @constructor
         * @param {hbb.ICliprdrFileContentsRequest=} [properties] Properties to set
         */
        function CliprdrFileContentsRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CliprdrFileContentsRequest stream_id.
         * @member {number} stream_id
         * @memberof hbb.CliprdrFileContentsRequest
         * @instance
         */
        CliprdrFileContentsRequest.prototype.stream_id = 0;

        /**
         * CliprdrFileContentsRequest list_index.
         * @member {number} list_index
         * @memberof hbb.CliprdrFileContentsRequest
         * @instance
         */
        CliprdrFileContentsRequest.prototype.list_index = 0;

        /**
         * CliprdrFileContentsRequest dw_flags.
         * @member {number} dw_flags
         * @memberof hbb.CliprdrFileContentsRequest
         * @instance
         */
        CliprdrFileContentsRequest.prototype.dw_flags = 0;

        /**
         * CliprdrFileContentsRequest n_position_low.
         * @member {number} n_position_low
         * @memberof hbb.CliprdrFileContentsRequest
         * @instance
         */
        CliprdrFileContentsRequest.prototype.n_position_low = 0;

        /**
         * CliprdrFileContentsRequest n_position_high.
         * @member {number} n_position_high
         * @memberof hbb.CliprdrFileContentsRequest
         * @instance
         */
        CliprdrFileContentsRequest.prototype.n_position_high = 0;

        /**
         * CliprdrFileContentsRequest cb_requested.
         * @member {number} cb_requested
         * @memberof hbb.CliprdrFileContentsRequest
         * @instance
         */
        CliprdrFileContentsRequest.prototype.cb_requested = 0;

        /**
         * CliprdrFileContentsRequest have_clip_data_id.
         * @member {boolean} have_clip_data_id
         * @memberof hbb.CliprdrFileContentsRequest
         * @instance
         */
        CliprdrFileContentsRequest.prototype.have_clip_data_id = false;

        /**
         * CliprdrFileContentsRequest clip_data_id.
         * @member {number} clip_data_id
         * @memberof hbb.CliprdrFileContentsRequest
         * @instance
         */
        CliprdrFileContentsRequest.prototype.clip_data_id = 0;

        /**
         * Encodes the specified CliprdrFileContentsRequest message. Does not implicitly {@link hbb.CliprdrFileContentsRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.CliprdrFileContentsRequest
         * @static
         * @param {hbb.ICliprdrFileContentsRequest} message CliprdrFileContentsRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CliprdrFileContentsRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.stream_id != null && Object.hasOwnProperty.call(message, "stream_id"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.stream_id);
            if (message.list_index != null && Object.hasOwnProperty.call(message, "list_index"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.list_index);
            if (message.dw_flags != null && Object.hasOwnProperty.call(message, "dw_flags"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.dw_flags);
            if (message.n_position_low != null && Object.hasOwnProperty.call(message, "n_position_low"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.n_position_low);
            if (message.n_position_high != null && Object.hasOwnProperty.call(message, "n_position_high"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.n_position_high);
            if (message.cb_requested != null && Object.hasOwnProperty.call(message, "cb_requested"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.cb_requested);
            if (message.have_clip_data_id != null && Object.hasOwnProperty.call(message, "have_clip_data_id"))
                writer.uint32(/* id 8, wireType 0 =*/64).bool(message.have_clip_data_id);
            if (message.clip_data_id != null && Object.hasOwnProperty.call(message, "clip_data_id"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.clip_data_id);
            return writer;
        };

        /**
         * Decodes a CliprdrFileContentsRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CliprdrFileContentsRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CliprdrFileContentsRequest} CliprdrFileContentsRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CliprdrFileContentsRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CliprdrFileContentsRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 2: {
                        message.stream_id = reader.int32();
                        break;
                    }
                case 3: {
                        message.list_index = reader.int32();
                        break;
                    }
                case 4: {
                        message.dw_flags = reader.int32();
                        break;
                    }
                case 5: {
                        message.n_position_low = reader.int32();
                        break;
                    }
                case 6: {
                        message.n_position_high = reader.int32();
                        break;
                    }
                case 7: {
                        message.cb_requested = reader.int32();
                        break;
                    }
                case 8: {
                        message.have_clip_data_id = reader.bool();
                        break;
                    }
                case 9: {
                        message.clip_data_id = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CliprdrFileContentsRequest
         * @function getTypeUrl
         * @memberof hbb.CliprdrFileContentsRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CliprdrFileContentsRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CliprdrFileContentsRequest";
        };

        return CliprdrFileContentsRequest;
    })();

    hbb.CliprdrFileContentsResponse = (function() {

        /**
         * Properties of a CliprdrFileContentsResponse.
         * @memberof hbb
         * @interface ICliprdrFileContentsResponse
         * @property {number|null} [msg_flags] CliprdrFileContentsResponse msg_flags
         * @property {number|null} [stream_id] CliprdrFileContentsResponse stream_id
         * @property {Uint8Array|null} [requested_data] CliprdrFileContentsResponse requested_data
         */

        /**
         * Constructs a new CliprdrFileContentsResponse.
         * @memberof hbb
         * @classdesc Represents a CliprdrFileContentsResponse.
         * @implements ICliprdrFileContentsResponse
         * @constructor
         * @param {hbb.ICliprdrFileContentsResponse=} [properties] Properties to set
         */
        function CliprdrFileContentsResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CliprdrFileContentsResponse msg_flags.
         * @member {number} msg_flags
         * @memberof hbb.CliprdrFileContentsResponse
         * @instance
         */
        CliprdrFileContentsResponse.prototype.msg_flags = 0;

        /**
         * CliprdrFileContentsResponse stream_id.
         * @member {number} stream_id
         * @memberof hbb.CliprdrFileContentsResponse
         * @instance
         */
        CliprdrFileContentsResponse.prototype.stream_id = 0;

        /**
         * CliprdrFileContentsResponse requested_data.
         * @member {Uint8Array} requested_data
         * @memberof hbb.CliprdrFileContentsResponse
         * @instance
         */
        CliprdrFileContentsResponse.prototype.requested_data = $util.newBuffer([]);

        /**
         * Encodes the specified CliprdrFileContentsResponse message. Does not implicitly {@link hbb.CliprdrFileContentsResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.CliprdrFileContentsResponse
         * @static
         * @param {hbb.ICliprdrFileContentsResponse} message CliprdrFileContentsResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CliprdrFileContentsResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.msg_flags != null && Object.hasOwnProperty.call(message, "msg_flags"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.msg_flags);
            if (message.stream_id != null && Object.hasOwnProperty.call(message, "stream_id"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.stream_id);
            if (message.requested_data != null && Object.hasOwnProperty.call(message, "requested_data"))
                writer.uint32(/* id 5, wireType 2 =*/42).bytes(message.requested_data);
            return writer;
        };

        /**
         * Decodes a CliprdrFileContentsResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CliprdrFileContentsResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CliprdrFileContentsResponse} CliprdrFileContentsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CliprdrFileContentsResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CliprdrFileContentsResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 3: {
                        message.msg_flags = reader.int32();
                        break;
                    }
                case 4: {
                        message.stream_id = reader.int32();
                        break;
                    }
                case 5: {
                        message.requested_data = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CliprdrFileContentsResponse
         * @function getTypeUrl
         * @memberof hbb.CliprdrFileContentsResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CliprdrFileContentsResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CliprdrFileContentsResponse";
        };

        return CliprdrFileContentsResponse;
    })();

    hbb.CliprdrTryEmpty = (function() {

        /**
         * Properties of a CliprdrTryEmpty.
         * @memberof hbb
         * @interface ICliprdrTryEmpty
         */

        /**
         * Constructs a new CliprdrTryEmpty.
         * @memberof hbb
         * @classdesc Represents a CliprdrTryEmpty.
         * @implements ICliprdrTryEmpty
         * @constructor
         * @param {hbb.ICliprdrTryEmpty=} [properties] Properties to set
         */
        function CliprdrTryEmpty(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Encodes the specified CliprdrTryEmpty message. Does not implicitly {@link hbb.CliprdrTryEmpty.verify|verify} messages.
         * @function encode
         * @memberof hbb.CliprdrTryEmpty
         * @static
         * @param {hbb.ICliprdrTryEmpty} message CliprdrTryEmpty message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CliprdrTryEmpty.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Decodes a CliprdrTryEmpty message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CliprdrTryEmpty
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CliprdrTryEmpty} CliprdrTryEmpty
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CliprdrTryEmpty.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CliprdrTryEmpty();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CliprdrTryEmpty
         * @function getTypeUrl
         * @memberof hbb.CliprdrTryEmpty
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CliprdrTryEmpty.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CliprdrTryEmpty";
        };

        return CliprdrTryEmpty;
    })();

    hbb.CliprdrFile = (function() {

        /**
         * Properties of a CliprdrFile.
         * @memberof hbb
         * @interface ICliprdrFile
         * @property {string|null} [name] CliprdrFile name
         * @property {number|null} [size] CliprdrFile size
         */

        /**
         * Constructs a new CliprdrFile.
         * @memberof hbb
         * @classdesc Represents a CliprdrFile.
         * @implements ICliprdrFile
         * @constructor
         * @param {hbb.ICliprdrFile=} [properties] Properties to set
         */
        function CliprdrFile(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CliprdrFile name.
         * @member {string} name
         * @memberof hbb.CliprdrFile
         * @instance
         */
        CliprdrFile.prototype.name = "";

        /**
         * CliprdrFile size.
         * @member {number} size
         * @memberof hbb.CliprdrFile
         * @instance
         */
        CliprdrFile.prototype.size = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Encodes the specified CliprdrFile message. Does not implicitly {@link hbb.CliprdrFile.verify|verify} messages.
         * @function encode
         * @memberof hbb.CliprdrFile
         * @static
         * @param {hbb.ICliprdrFile} message CliprdrFile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CliprdrFile.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
            if (message.size != null && Object.hasOwnProperty.call(message, "size"))
                writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.size);
            return writer;
        };

        /**
         * Decodes a CliprdrFile message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CliprdrFile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CliprdrFile} CliprdrFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CliprdrFile.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CliprdrFile();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.name = reader.string();
                        break;
                    }
                case 2: {
                        message.size = reader.uint64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CliprdrFile
         * @function getTypeUrl
         * @memberof hbb.CliprdrFile
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CliprdrFile.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CliprdrFile";
        };

        return CliprdrFile;
    })();

    hbb.CliprdrFiles = (function() {

        /**
         * Properties of a CliprdrFiles.
         * @memberof hbb
         * @interface ICliprdrFiles
         * @property {Array.<hbb.ICliprdrFile>|null} [files] CliprdrFiles files
         */

        /**
         * Constructs a new CliprdrFiles.
         * @memberof hbb
         * @classdesc Represents a CliprdrFiles.
         * @implements ICliprdrFiles
         * @constructor
         * @param {hbb.ICliprdrFiles=} [properties] Properties to set
         */
        function CliprdrFiles(properties) {
            this.files = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CliprdrFiles files.
         * @member {Array.<hbb.ICliprdrFile>} files
         * @memberof hbb.CliprdrFiles
         * @instance
         */
        CliprdrFiles.prototype.files = $util.emptyArray;

        /**
         * Encodes the specified CliprdrFiles message. Does not implicitly {@link hbb.CliprdrFiles.verify|verify} messages.
         * @function encode
         * @memberof hbb.CliprdrFiles
         * @static
         * @param {hbb.ICliprdrFiles} message CliprdrFiles message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CliprdrFiles.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.files != null && message.files.length)
                for (let i = 0; i < message.files.length; ++i)
                    $root.hbb.CliprdrFile.encode(message.files[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a CliprdrFiles message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CliprdrFiles
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CliprdrFiles} CliprdrFiles
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CliprdrFiles.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CliprdrFiles();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        if (!(message.files && message.files.length))
                            message.files = [];
                        message.files.push($root.hbb.CliprdrFile.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CliprdrFiles
         * @function getTypeUrl
         * @memberof hbb.CliprdrFiles
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CliprdrFiles.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CliprdrFiles";
        };

        return CliprdrFiles;
    })();

    hbb.Cliprdr = (function() {

        /**
         * Properties of a Cliprdr.
         * @memberof hbb
         * @interface ICliprdr
         * @property {hbb.ICliprdrMonitorReady|null} [ready] Cliprdr ready
         * @property {hbb.ICliprdrServerFormatList|null} [format_list] Cliprdr format_list
         * @property {hbb.ICliprdrServerFormatListResponse|null} [format_list_response] Cliprdr format_list_response
         * @property {hbb.ICliprdrServerFormatDataRequest|null} [format_data_request] Cliprdr format_data_request
         * @property {hbb.ICliprdrServerFormatDataResponse|null} [format_data_response] Cliprdr format_data_response
         * @property {hbb.ICliprdrFileContentsRequest|null} [file_contents_request] Cliprdr file_contents_request
         * @property {hbb.ICliprdrFileContentsResponse|null} [file_contents_response] Cliprdr file_contents_response
         * @property {hbb.ICliprdrTryEmpty|null} [try_empty] Cliprdr try_empty
         * @property {hbb.ICliprdrFiles|null} [files] Cliprdr files
         */

        /**
         * Constructs a new Cliprdr.
         * @memberof hbb
         * @classdesc Represents a Cliprdr.
         * @implements ICliprdr
         * @constructor
         * @param {hbb.ICliprdr=} [properties] Properties to set
         */
        function Cliprdr(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Cliprdr ready.
         * @member {hbb.ICliprdrMonitorReady|null|undefined} ready
         * @memberof hbb.Cliprdr
         * @instance
         */
        Cliprdr.prototype.ready = null;

        /**
         * Cliprdr format_list.
         * @member {hbb.ICliprdrServerFormatList|null|undefined} format_list
         * @memberof hbb.Cliprdr
         * @instance
         */
        Cliprdr.prototype.format_list = null;

        /**
         * Cliprdr format_list_response.
         * @member {hbb.ICliprdrServerFormatListResponse|null|undefined} format_list_response
         * @memberof hbb.Cliprdr
         * @instance
         */
        Cliprdr.prototype.format_list_response = null;

        /**
         * Cliprdr format_data_request.
         * @member {hbb.ICliprdrServerFormatDataRequest|null|undefined} format_data_request
         * @memberof hbb.Cliprdr
         * @instance
         */
        Cliprdr.prototype.format_data_request = null;

        /**
         * Cliprdr format_data_response.
         * @member {hbb.ICliprdrServerFormatDataResponse|null|undefined} format_data_response
         * @memberof hbb.Cliprdr
         * @instance
         */
        Cliprdr.prototype.format_data_response = null;

        /**
         * Cliprdr file_contents_request.
         * @member {hbb.ICliprdrFileContentsRequest|null|undefined} file_contents_request
         * @memberof hbb.Cliprdr
         * @instance
         */
        Cliprdr.prototype.file_contents_request = null;

        /**
         * Cliprdr file_contents_response.
         * @member {hbb.ICliprdrFileContentsResponse|null|undefined} file_contents_response
         * @memberof hbb.Cliprdr
         * @instance
         */
        Cliprdr.prototype.file_contents_response = null;

        /**
         * Cliprdr try_empty.
         * @member {hbb.ICliprdrTryEmpty|null|undefined} try_empty
         * @memberof hbb.Cliprdr
         * @instance
         */
        Cliprdr.prototype.try_empty = null;

        /**
         * Cliprdr files.
         * @member {hbb.ICliprdrFiles|null|undefined} files
         * @memberof hbb.Cliprdr
         * @instance
         */
        Cliprdr.prototype.files = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * Cliprdr union.
         * @member {"ready"|"format_list"|"format_list_response"|"format_data_request"|"format_data_response"|"file_contents_request"|"file_contents_response"|"try_empty"|"files"|undefined} union
         * @memberof hbb.Cliprdr
         * @instance
         */
        Object.defineProperty(Cliprdr.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["ready", "format_list", "format_list_response", "format_data_request", "format_data_response", "file_contents_request", "file_contents_response", "try_empty", "files"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified Cliprdr message. Does not implicitly {@link hbb.Cliprdr.verify|verify} messages.
         * @function encode
         * @memberof hbb.Cliprdr
         * @static
         * @param {hbb.ICliprdr} message Cliprdr message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Cliprdr.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.ready != null && Object.hasOwnProperty.call(message, "ready"))
                $root.hbb.CliprdrMonitorReady.encode(message.ready, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            if (message.format_list != null && Object.hasOwnProperty.call(message, "format_list"))
                $root.hbb.CliprdrServerFormatList.encode(message.format_list, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.format_list_response != null && Object.hasOwnProperty.call(message, "format_list_response"))
                $root.hbb.CliprdrServerFormatListResponse.encode(message.format_list_response, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            if (message.format_data_request != null && Object.hasOwnProperty.call(message, "format_data_request"))
                $root.hbb.CliprdrServerFormatDataRequest.encode(message.format_data_request, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
            if (message.format_data_response != null && Object.hasOwnProperty.call(message, "format_data_response"))
                $root.hbb.CliprdrServerFormatDataResponse.encode(message.format_data_response, writer.uint32(/* id 5, wireType 2 =*/42).fork(), q + 1).ldelim();
            if (message.file_contents_request != null && Object.hasOwnProperty.call(message, "file_contents_request"))
                $root.hbb.CliprdrFileContentsRequest.encode(message.file_contents_request, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
            if (message.file_contents_response != null && Object.hasOwnProperty.call(message, "file_contents_response"))
                $root.hbb.CliprdrFileContentsResponse.encode(message.file_contents_response, writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
            if (message.try_empty != null && Object.hasOwnProperty.call(message, "try_empty"))
                $root.hbb.CliprdrTryEmpty.encode(message.try_empty, writer.uint32(/* id 8, wireType 2 =*/66).fork(), q + 1).ldelim();
            if (message.files != null && Object.hasOwnProperty.call(message, "files"))
                $root.hbb.CliprdrFiles.encode(message.files, writer.uint32(/* id 9, wireType 2 =*/74).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a Cliprdr message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.Cliprdr
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.Cliprdr} Cliprdr
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Cliprdr.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.Cliprdr();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.ready = $root.hbb.CliprdrMonitorReady.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        message.format_list = $root.hbb.CliprdrServerFormatList.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.format_list_response = $root.hbb.CliprdrServerFormatListResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        message.format_data_request = $root.hbb.CliprdrServerFormatDataRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 5: {
                        message.format_data_response = $root.hbb.CliprdrServerFormatDataResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 6: {
                        message.file_contents_request = $root.hbb.CliprdrFileContentsRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 7: {
                        message.file_contents_response = $root.hbb.CliprdrFileContentsResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 8: {
                        message.try_empty = $root.hbb.CliprdrTryEmpty.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 9: {
                        message.files = $root.hbb.CliprdrFiles.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for Cliprdr
         * @function getTypeUrl
         * @memberof hbb.Cliprdr
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Cliprdr.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.Cliprdr";
        };

        return Cliprdr;
    })();

    hbb.Resolution = (function() {

        /**
         * Properties of a Resolution.
         * @memberof hbb
         * @interface IResolution
         * @property {number|null} [width] Resolution width
         * @property {number|null} [height] Resolution height
         */

        /**
         * Constructs a new Resolution.
         * @memberof hbb
         * @classdesc Represents a Resolution.
         * @implements IResolution
         * @constructor
         * @param {hbb.IResolution=} [properties] Properties to set
         */
        function Resolution(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Resolution width.
         * @member {number} width
         * @memberof hbb.Resolution
         * @instance
         */
        Resolution.prototype.width = 0;

        /**
         * Resolution height.
         * @member {number} height
         * @memberof hbb.Resolution
         * @instance
         */
        Resolution.prototype.height = 0;

        /**
         * Encodes the specified Resolution message. Does not implicitly {@link hbb.Resolution.verify|verify} messages.
         * @function encode
         * @memberof hbb.Resolution
         * @static
         * @param {hbb.IResolution} message Resolution message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Resolution.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.width != null && Object.hasOwnProperty.call(message, "width"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.width);
            if (message.height != null && Object.hasOwnProperty.call(message, "height"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.height);
            return writer;
        };

        /**
         * Decodes a Resolution message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.Resolution
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.Resolution} Resolution
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Resolution.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.Resolution();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.width = reader.int32();
                        break;
                    }
                case 2: {
                        message.height = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for Resolution
         * @function getTypeUrl
         * @memberof hbb.Resolution
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Resolution.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.Resolution";
        };

        return Resolution;
    })();

    hbb.DisplayResolution = (function() {

        /**
         * Properties of a DisplayResolution.
         * @memberof hbb
         * @interface IDisplayResolution
         * @property {number|null} [display] DisplayResolution display
         * @property {hbb.IResolution|null} [resolution] DisplayResolution resolution
         */

        /**
         * Constructs a new DisplayResolution.
         * @memberof hbb
         * @classdesc Represents a DisplayResolution.
         * @implements IDisplayResolution
         * @constructor
         * @param {hbb.IDisplayResolution=} [properties] Properties to set
         */
        function DisplayResolution(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DisplayResolution display.
         * @member {number} display
         * @memberof hbb.DisplayResolution
         * @instance
         */
        DisplayResolution.prototype.display = 0;

        /**
         * DisplayResolution resolution.
         * @member {hbb.IResolution|null|undefined} resolution
         * @memberof hbb.DisplayResolution
         * @instance
         */
        DisplayResolution.prototype.resolution = null;

        /**
         * Encodes the specified DisplayResolution message. Does not implicitly {@link hbb.DisplayResolution.verify|verify} messages.
         * @function encode
         * @memberof hbb.DisplayResolution
         * @static
         * @param {hbb.IDisplayResolution} message DisplayResolution message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DisplayResolution.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.display != null && Object.hasOwnProperty.call(message, "display"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.display);
            if (message.resolution != null && Object.hasOwnProperty.call(message, "resolution"))
                $root.hbb.Resolution.encode(message.resolution, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a DisplayResolution message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.DisplayResolution
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.DisplayResolution} DisplayResolution
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DisplayResolution.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.DisplayResolution();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.display = reader.int32();
                        break;
                    }
                case 2: {
                        message.resolution = $root.hbb.Resolution.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for DisplayResolution
         * @function getTypeUrl
         * @memberof hbb.DisplayResolution
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        DisplayResolution.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.DisplayResolution";
        };

        return DisplayResolution;
    })();

    hbb.SupportedResolutions = (function() {

        /**
         * Properties of a SupportedResolutions.
         * @memberof hbb
         * @interface ISupportedResolutions
         * @property {Array.<hbb.IResolution>|null} [resolutions] SupportedResolutions resolutions
         */

        /**
         * Constructs a new SupportedResolutions.
         * @memberof hbb
         * @classdesc Represents a SupportedResolutions.
         * @implements ISupportedResolutions
         * @constructor
         * @param {hbb.ISupportedResolutions=} [properties] Properties to set
         */
        function SupportedResolutions(properties) {
            this.resolutions = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SupportedResolutions resolutions.
         * @member {Array.<hbb.IResolution>} resolutions
         * @memberof hbb.SupportedResolutions
         * @instance
         */
        SupportedResolutions.prototype.resolutions = $util.emptyArray;

        /**
         * Encodes the specified SupportedResolutions message. Does not implicitly {@link hbb.SupportedResolutions.verify|verify} messages.
         * @function encode
         * @memberof hbb.SupportedResolutions
         * @static
         * @param {hbb.ISupportedResolutions} message SupportedResolutions message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SupportedResolutions.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.resolutions != null && message.resolutions.length)
                for (let i = 0; i < message.resolutions.length; ++i)
                    $root.hbb.Resolution.encode(message.resolutions[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a SupportedResolutions message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.SupportedResolutions
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.SupportedResolutions} SupportedResolutions
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SupportedResolutions.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.SupportedResolutions();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        if (!(message.resolutions && message.resolutions.length))
                            message.resolutions = [];
                        message.resolutions.push($root.hbb.Resolution.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for SupportedResolutions
         * @function getTypeUrl
         * @memberof hbb.SupportedResolutions
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SupportedResolutions.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.SupportedResolutions";
        };

        return SupportedResolutions;
    })();

    hbb.SwitchDisplay = (function() {

        /**
         * Properties of a SwitchDisplay.
         * @memberof hbb
         * @interface ISwitchDisplay
         * @property {number|null} [display] SwitchDisplay display
         * @property {number|null} [x] SwitchDisplay x
         * @property {number|null} [y] SwitchDisplay y
         * @property {number|null} [width] SwitchDisplay width
         * @property {number|null} [height] SwitchDisplay height
         * @property {boolean|null} [cursor_embedded] SwitchDisplay cursor_embedded
         * @property {hbb.ISupportedResolutions|null} [resolutions] SwitchDisplay resolutions
         * @property {hbb.IResolution|null} [original_resolution] SwitchDisplay original_resolution
         */

        /**
         * Constructs a new SwitchDisplay.
         * @memberof hbb
         * @classdesc Represents a SwitchDisplay.
         * @implements ISwitchDisplay
         * @constructor
         * @param {hbb.ISwitchDisplay=} [properties] Properties to set
         */
        function SwitchDisplay(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SwitchDisplay display.
         * @member {number} display
         * @memberof hbb.SwitchDisplay
         * @instance
         */
        SwitchDisplay.prototype.display = 0;

        /**
         * SwitchDisplay x.
         * @member {number} x
         * @memberof hbb.SwitchDisplay
         * @instance
         */
        SwitchDisplay.prototype.x = 0;

        /**
         * SwitchDisplay y.
         * @member {number} y
         * @memberof hbb.SwitchDisplay
         * @instance
         */
        SwitchDisplay.prototype.y = 0;

        /**
         * SwitchDisplay width.
         * @member {number} width
         * @memberof hbb.SwitchDisplay
         * @instance
         */
        SwitchDisplay.prototype.width = 0;

        /**
         * SwitchDisplay height.
         * @member {number} height
         * @memberof hbb.SwitchDisplay
         * @instance
         */
        SwitchDisplay.prototype.height = 0;

        /**
         * SwitchDisplay cursor_embedded.
         * @member {boolean} cursor_embedded
         * @memberof hbb.SwitchDisplay
         * @instance
         */
        SwitchDisplay.prototype.cursor_embedded = false;

        /**
         * SwitchDisplay resolutions.
         * @member {hbb.ISupportedResolutions|null|undefined} resolutions
         * @memberof hbb.SwitchDisplay
         * @instance
         */
        SwitchDisplay.prototype.resolutions = null;

        /**
         * SwitchDisplay original_resolution.
         * @member {hbb.IResolution|null|undefined} original_resolution
         * @memberof hbb.SwitchDisplay
         * @instance
         */
        SwitchDisplay.prototype.original_resolution = null;

        /**
         * Encodes the specified SwitchDisplay message. Does not implicitly {@link hbb.SwitchDisplay.verify|verify} messages.
         * @function encode
         * @memberof hbb.SwitchDisplay
         * @static
         * @param {hbb.ISwitchDisplay} message SwitchDisplay message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SwitchDisplay.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.display != null && Object.hasOwnProperty.call(message, "display"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.display);
            if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.x);
            if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.y);
            if (message.width != null && Object.hasOwnProperty.call(message, "width"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.width);
            if (message.height != null && Object.hasOwnProperty.call(message, "height"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.height);
            if (message.cursor_embedded != null && Object.hasOwnProperty.call(message, "cursor_embedded"))
                writer.uint32(/* id 6, wireType 0 =*/48).bool(message.cursor_embedded);
            if (message.resolutions != null && Object.hasOwnProperty.call(message, "resolutions"))
                $root.hbb.SupportedResolutions.encode(message.resolutions, writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
            if (message.original_resolution != null && Object.hasOwnProperty.call(message, "original_resolution"))
                $root.hbb.Resolution.encode(message.original_resolution, writer.uint32(/* id 8, wireType 2 =*/66).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a SwitchDisplay message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.SwitchDisplay
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.SwitchDisplay} SwitchDisplay
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SwitchDisplay.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.SwitchDisplay();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.display = reader.int32();
                        break;
                    }
                case 2: {
                        message.x = reader.sint32();
                        break;
                    }
                case 3: {
                        message.y = reader.sint32();
                        break;
                    }
                case 4: {
                        message.width = reader.int32();
                        break;
                    }
                case 5: {
                        message.height = reader.int32();
                        break;
                    }
                case 6: {
                        message.cursor_embedded = reader.bool();
                        break;
                    }
                case 7: {
                        message.resolutions = $root.hbb.SupportedResolutions.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 8: {
                        message.original_resolution = $root.hbb.Resolution.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for SwitchDisplay
         * @function getTypeUrl
         * @memberof hbb.SwitchDisplay
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SwitchDisplay.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.SwitchDisplay";
        };

        return SwitchDisplay;
    })();

    hbb.CaptureDisplays = (function() {

        /**
         * Properties of a CaptureDisplays.
         * @memberof hbb
         * @interface ICaptureDisplays
         * @property {Array.<number>|null} [add] CaptureDisplays add
         * @property {Array.<number>|null} [sub] CaptureDisplays sub
         * @property {Array.<number>|null} [set] CaptureDisplays set
         */

        /**
         * Constructs a new CaptureDisplays.
         * @memberof hbb
         * @classdesc Represents a CaptureDisplays.
         * @implements ICaptureDisplays
         * @constructor
         * @param {hbb.ICaptureDisplays=} [properties] Properties to set
         */
        function CaptureDisplays(properties) {
            this.add = [];
            this.sub = [];
            this.set = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CaptureDisplays add.
         * @member {Array.<number>} add
         * @memberof hbb.CaptureDisplays
         * @instance
         */
        CaptureDisplays.prototype.add = $util.emptyArray;

        /**
         * CaptureDisplays sub.
         * @member {Array.<number>} sub
         * @memberof hbb.CaptureDisplays
         * @instance
         */
        CaptureDisplays.prototype.sub = $util.emptyArray;

        /**
         * CaptureDisplays set.
         * @member {Array.<number>} set
         * @memberof hbb.CaptureDisplays
         * @instance
         */
        CaptureDisplays.prototype.set = $util.emptyArray;

        /**
         * Encodes the specified CaptureDisplays message. Does not implicitly {@link hbb.CaptureDisplays.verify|verify} messages.
         * @function encode
         * @memberof hbb.CaptureDisplays
         * @static
         * @param {hbb.ICaptureDisplays} message CaptureDisplays message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CaptureDisplays.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.add != null && message.add.length) {
                writer.uint32(/* id 1, wireType 2 =*/10).fork();
                for (let i = 0; i < message.add.length; ++i)
                    writer.int32(message.add[i]);
                writer.ldelim();
            }
            if (message.sub != null && message.sub.length) {
                writer.uint32(/* id 2, wireType 2 =*/18).fork();
                for (let i = 0; i < message.sub.length; ++i)
                    writer.int32(message.sub[i]);
                writer.ldelim();
            }
            if (message.set != null && message.set.length) {
                writer.uint32(/* id 3, wireType 2 =*/26).fork();
                for (let i = 0; i < message.set.length; ++i)
                    writer.int32(message.set[i]);
                writer.ldelim();
            }
            return writer;
        };

        /**
         * Decodes a CaptureDisplays message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CaptureDisplays
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CaptureDisplays} CaptureDisplays
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CaptureDisplays.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CaptureDisplays();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        if (!(message.add && message.add.length))
                            message.add = [];
                        if ((tag & 7) === 2) {
                            let end2 = reader.uint32() + reader.pos;
                            if (end2 > reader.len)
                                throw RangeError("index out of range");
                            reader.len = end2;
                            while (reader.pos < end2)
                                message.add.push(reader.int32());
                            if (reader.pos !== end2)
                                throw RangeError("index out of range");
                            reader.len = end;
                        } else
                            message.add.push(reader.int32());
                        break;
                    }
                case 2: {
                        if (!(message.sub && message.sub.length))
                            message.sub = [];
                        if ((tag & 7) === 2) {
                            let end2 = reader.uint32() + reader.pos;
                            if (end2 > reader.len)
                                throw RangeError("index out of range");
                            reader.len = end2;
                            while (reader.pos < end2)
                                message.sub.push(reader.int32());
                            if (reader.pos !== end2)
                                throw RangeError("index out of range");
                            reader.len = end;
                        } else
                            message.sub.push(reader.int32());
                        break;
                    }
                case 3: {
                        if (!(message.set && message.set.length))
                            message.set = [];
                        if ((tag & 7) === 2) {
                            let end2 = reader.uint32() + reader.pos;
                            if (end2 > reader.len)
                                throw RangeError("index out of range");
                            reader.len = end2;
                            while (reader.pos < end2)
                                message.set.push(reader.int32());
                            if (reader.pos !== end2)
                                throw RangeError("index out of range");
                            reader.len = end;
                        } else
                            message.set.push(reader.int32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CaptureDisplays
         * @function getTypeUrl
         * @memberof hbb.CaptureDisplays
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CaptureDisplays.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CaptureDisplays";
        };

        return CaptureDisplays;
    })();

    hbb.ToggleVirtualDisplay = (function() {

        /**
         * Properties of a ToggleVirtualDisplay.
         * @memberof hbb
         * @interface IToggleVirtualDisplay
         * @property {number|null} [display] ToggleVirtualDisplay display
         * @property {boolean|null} [on] ToggleVirtualDisplay on
         */

        /**
         * Constructs a new ToggleVirtualDisplay.
         * @memberof hbb
         * @classdesc Represents a ToggleVirtualDisplay.
         * @implements IToggleVirtualDisplay
         * @constructor
         * @param {hbb.IToggleVirtualDisplay=} [properties] Properties to set
         */
        function ToggleVirtualDisplay(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ToggleVirtualDisplay display.
         * @member {number} display
         * @memberof hbb.ToggleVirtualDisplay
         * @instance
         */
        ToggleVirtualDisplay.prototype.display = 0;

        /**
         * ToggleVirtualDisplay on.
         * @member {boolean} on
         * @memberof hbb.ToggleVirtualDisplay
         * @instance
         */
        ToggleVirtualDisplay.prototype.on = false;

        /**
         * Encodes the specified ToggleVirtualDisplay message. Does not implicitly {@link hbb.ToggleVirtualDisplay.verify|verify} messages.
         * @function encode
         * @memberof hbb.ToggleVirtualDisplay
         * @static
         * @param {hbb.IToggleVirtualDisplay} message ToggleVirtualDisplay message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ToggleVirtualDisplay.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.display != null && Object.hasOwnProperty.call(message, "display"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.display);
            if (message.on != null && Object.hasOwnProperty.call(message, "on"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.on);
            return writer;
        };

        /**
         * Decodes a ToggleVirtualDisplay message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ToggleVirtualDisplay
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ToggleVirtualDisplay} ToggleVirtualDisplay
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ToggleVirtualDisplay.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ToggleVirtualDisplay();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.display = reader.int32();
                        break;
                    }
                case 2: {
                        message.on = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ToggleVirtualDisplay
         * @function getTypeUrl
         * @memberof hbb.ToggleVirtualDisplay
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ToggleVirtualDisplay.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ToggleVirtualDisplay";
        };

        return ToggleVirtualDisplay;
    })();

    hbb.TogglePrivacyMode = (function() {

        /**
         * Properties of a TogglePrivacyMode.
         * @memberof hbb
         * @interface ITogglePrivacyMode
         * @property {string|null} [impl_key] TogglePrivacyMode impl_key
         * @property {boolean|null} [on] TogglePrivacyMode on
         */

        /**
         * Constructs a new TogglePrivacyMode.
         * @memberof hbb
         * @classdesc Represents a TogglePrivacyMode.
         * @implements ITogglePrivacyMode
         * @constructor
         * @param {hbb.ITogglePrivacyMode=} [properties] Properties to set
         */
        function TogglePrivacyMode(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TogglePrivacyMode impl_key.
         * @member {string} impl_key
         * @memberof hbb.TogglePrivacyMode
         * @instance
         */
        TogglePrivacyMode.prototype.impl_key = "";

        /**
         * TogglePrivacyMode on.
         * @member {boolean} on
         * @memberof hbb.TogglePrivacyMode
         * @instance
         */
        TogglePrivacyMode.prototype.on = false;

        /**
         * Encodes the specified TogglePrivacyMode message. Does not implicitly {@link hbb.TogglePrivacyMode.verify|verify} messages.
         * @function encode
         * @memberof hbb.TogglePrivacyMode
         * @static
         * @param {hbb.ITogglePrivacyMode} message TogglePrivacyMode message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TogglePrivacyMode.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.impl_key != null && Object.hasOwnProperty.call(message, "impl_key"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.impl_key);
            if (message.on != null && Object.hasOwnProperty.call(message, "on"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.on);
            return writer;
        };

        /**
         * Decodes a TogglePrivacyMode message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TogglePrivacyMode
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TogglePrivacyMode} TogglePrivacyMode
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TogglePrivacyMode.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TogglePrivacyMode();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.impl_key = reader.string();
                        break;
                    }
                case 2: {
                        message.on = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TogglePrivacyMode
         * @function getTypeUrl
         * @memberof hbb.TogglePrivacyMode
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TogglePrivacyMode.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TogglePrivacyMode";
        };

        return TogglePrivacyMode;
    })();

    hbb.PermissionInfo = (function() {

        /**
         * Properties of a PermissionInfo.
         * @memberof hbb
         * @interface IPermissionInfo
         * @property {hbb.PermissionInfo.Permission|null} [permission] PermissionInfo permission
         * @property {boolean|null} [enabled] PermissionInfo enabled
         */

        /**
         * Constructs a new PermissionInfo.
         * @memberof hbb
         * @classdesc Represents a PermissionInfo.
         * @implements IPermissionInfo
         * @constructor
         * @param {hbb.IPermissionInfo=} [properties] Properties to set
         */
        function PermissionInfo(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PermissionInfo permission.
         * @member {hbb.PermissionInfo.Permission} permission
         * @memberof hbb.PermissionInfo
         * @instance
         */
        PermissionInfo.prototype.permission = 0;

        /**
         * PermissionInfo enabled.
         * @member {boolean} enabled
         * @memberof hbb.PermissionInfo
         * @instance
         */
        PermissionInfo.prototype.enabled = false;

        /**
         * Encodes the specified PermissionInfo message. Does not implicitly {@link hbb.PermissionInfo.verify|verify} messages.
         * @function encode
         * @memberof hbb.PermissionInfo
         * @static
         * @param {hbb.IPermissionInfo} message PermissionInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PermissionInfo.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.permission != null && Object.hasOwnProperty.call(message, "permission"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.permission);
            if (message.enabled != null && Object.hasOwnProperty.call(message, "enabled"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.enabled);
            return writer;
        };

        /**
         * Decodes a PermissionInfo message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PermissionInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PermissionInfo} PermissionInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PermissionInfo.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PermissionInfo();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.permission = reader.int32();
                        break;
                    }
                case 2: {
                        message.enabled = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PermissionInfo
         * @function getTypeUrl
         * @memberof hbb.PermissionInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PermissionInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PermissionInfo";
        };

        /**
         * Permission enum.
         * @name hbb.PermissionInfo.Permission
         * @enum {number}
         * @property {number} Keyboard=0 Keyboard value
         * @property {number} Clipboard=2 Clipboard value
         * @property {number} Audio=3 Audio value
         * @property {number} File=4 File value
         * @property {number} Restart=5 Restart value
         * @property {number} Recording=6 Recording value
         * @property {number} BlockInput=7 BlockInput value
         * @property {number} PrivacyMode=8 PrivacyMode value
         */
        PermissionInfo.Permission = (function() {
            const valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "Keyboard"] = 0;
            values[valuesById[2] = "Clipboard"] = 2;
            values[valuesById[3] = "Audio"] = 3;
            values[valuesById[4] = "File"] = 4;
            values[valuesById[5] = "Restart"] = 5;
            values[valuesById[6] = "Recording"] = 6;
            values[valuesById[7] = "BlockInput"] = 7;
            values[valuesById[8] = "PrivacyMode"] = 8;
            return values;
        })();

        return PermissionInfo;
    })();

    /**
     * ImageQuality enum.
     * @name hbb.ImageQuality
     * @enum {number}
     * @property {number} NotSet=0 NotSet value
     * @property {number} Low=2 Low value
     * @property {number} Balanced=3 Balanced value
     * @property {number} Best=4 Best value
     */
    hbb.ImageQuality = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "NotSet"] = 0;
        values[valuesById[2] = "Low"] = 2;
        values[valuesById[3] = "Balanced"] = 3;
        values[valuesById[4] = "Best"] = 4;
        return values;
    })();

    hbb.SupportedDecoding = (function() {

        /**
         * Properties of a SupportedDecoding.
         * @memberof hbb
         * @interface ISupportedDecoding
         * @property {number|null} [ability_vp9] SupportedDecoding ability_vp9
         * @property {number|null} [ability_h264] SupportedDecoding ability_h264
         * @property {number|null} [ability_h265] SupportedDecoding ability_h265
         * @property {hbb.SupportedDecoding.PreferCodec|null} [prefer] SupportedDecoding prefer
         * @property {number|null} [ability_vp8] SupportedDecoding ability_vp8
         * @property {number|null} [ability_av1] SupportedDecoding ability_av1
         * @property {hbb.ICodecAbility|null} [i444] SupportedDecoding i444
         * @property {hbb.Chroma|null} [prefer_chroma] SupportedDecoding prefer_chroma
         */

        /**
         * Constructs a new SupportedDecoding.
         * @memberof hbb
         * @classdesc Represents a SupportedDecoding.
         * @implements ISupportedDecoding
         * @constructor
         * @param {hbb.ISupportedDecoding=} [properties] Properties to set
         */
        function SupportedDecoding(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SupportedDecoding ability_vp9.
         * @member {number} ability_vp9
         * @memberof hbb.SupportedDecoding
         * @instance
         */
        SupportedDecoding.prototype.ability_vp9 = 0;

        /**
         * SupportedDecoding ability_h264.
         * @member {number} ability_h264
         * @memberof hbb.SupportedDecoding
         * @instance
         */
        SupportedDecoding.prototype.ability_h264 = 0;

        /**
         * SupportedDecoding ability_h265.
         * @member {number} ability_h265
         * @memberof hbb.SupportedDecoding
         * @instance
         */
        SupportedDecoding.prototype.ability_h265 = 0;

        /**
         * SupportedDecoding prefer.
         * @member {hbb.SupportedDecoding.PreferCodec} prefer
         * @memberof hbb.SupportedDecoding
         * @instance
         */
        SupportedDecoding.prototype.prefer = 0;

        /**
         * SupportedDecoding ability_vp8.
         * @member {number} ability_vp8
         * @memberof hbb.SupportedDecoding
         * @instance
         */
        SupportedDecoding.prototype.ability_vp8 = 0;

        /**
         * SupportedDecoding ability_av1.
         * @member {number} ability_av1
         * @memberof hbb.SupportedDecoding
         * @instance
         */
        SupportedDecoding.prototype.ability_av1 = 0;

        /**
         * SupportedDecoding i444.
         * @member {hbb.ICodecAbility|null|undefined} i444
         * @memberof hbb.SupportedDecoding
         * @instance
         */
        SupportedDecoding.prototype.i444 = null;

        /**
         * SupportedDecoding prefer_chroma.
         * @member {hbb.Chroma} prefer_chroma
         * @memberof hbb.SupportedDecoding
         * @instance
         */
        SupportedDecoding.prototype.prefer_chroma = 0;

        /**
         * Encodes the specified SupportedDecoding message. Does not implicitly {@link hbb.SupportedDecoding.verify|verify} messages.
         * @function encode
         * @memberof hbb.SupportedDecoding
         * @static
         * @param {hbb.ISupportedDecoding} message SupportedDecoding message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SupportedDecoding.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.ability_vp9 != null && Object.hasOwnProperty.call(message, "ability_vp9"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.ability_vp9);
            if (message.ability_h264 != null && Object.hasOwnProperty.call(message, "ability_h264"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.ability_h264);
            if (message.ability_h265 != null && Object.hasOwnProperty.call(message, "ability_h265"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.ability_h265);
            if (message.prefer != null && Object.hasOwnProperty.call(message, "prefer"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.prefer);
            if (message.ability_vp8 != null && Object.hasOwnProperty.call(message, "ability_vp8"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.ability_vp8);
            if (message.ability_av1 != null && Object.hasOwnProperty.call(message, "ability_av1"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.ability_av1);
            if (message.i444 != null && Object.hasOwnProperty.call(message, "i444"))
                $root.hbb.CodecAbility.encode(message.i444, writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
            if (message.prefer_chroma != null && Object.hasOwnProperty.call(message, "prefer_chroma"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.prefer_chroma);
            return writer;
        };

        /**
         * Decodes a SupportedDecoding message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.SupportedDecoding
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.SupportedDecoding} SupportedDecoding
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SupportedDecoding.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.SupportedDecoding();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.ability_vp9 = reader.int32();
                        break;
                    }
                case 2: {
                        message.ability_h264 = reader.int32();
                        break;
                    }
                case 3: {
                        message.ability_h265 = reader.int32();
                        break;
                    }
                case 4: {
                        message.prefer = reader.int32();
                        break;
                    }
                case 5: {
                        message.ability_vp8 = reader.int32();
                        break;
                    }
                case 6: {
                        message.ability_av1 = reader.int32();
                        break;
                    }
                case 7: {
                        message.i444 = $root.hbb.CodecAbility.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 8: {
                        message.prefer_chroma = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for SupportedDecoding
         * @function getTypeUrl
         * @memberof hbb.SupportedDecoding
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SupportedDecoding.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.SupportedDecoding";
        };

        /**
         * PreferCodec enum.
         * @name hbb.SupportedDecoding.PreferCodec
         * @enum {number}
         * @property {number} Auto=0 Auto value
         * @property {number} VP9=1 VP9 value
         * @property {number} H264=2 H264 value
         * @property {number} H265=3 H265 value
         * @property {number} VP8=4 VP8 value
         * @property {number} AV1=5 AV1 value
         */
        SupportedDecoding.PreferCodec = (function() {
            const valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "Auto"] = 0;
            values[valuesById[1] = "VP9"] = 1;
            values[valuesById[2] = "H264"] = 2;
            values[valuesById[3] = "H265"] = 3;
            values[valuesById[4] = "VP8"] = 4;
            values[valuesById[5] = "AV1"] = 5;
            return values;
        })();

        return SupportedDecoding;
    })();

    hbb.OptionMessage = (function() {

        /**
         * Properties of an OptionMessage.
         * @memberof hbb
         * @interface IOptionMessage
         * @property {hbb.ImageQuality|null} [image_quality] OptionMessage image_quality
         * @property {hbb.OptionMessage.BoolOption|null} [lock_after_session_end] OptionMessage lock_after_session_end
         * @property {hbb.OptionMessage.BoolOption|null} [show_remote_cursor] OptionMessage show_remote_cursor
         * @property {hbb.OptionMessage.BoolOption|null} [privacy_mode] OptionMessage privacy_mode
         * @property {hbb.OptionMessage.BoolOption|null} [block_input] OptionMessage block_input
         * @property {number|null} [custom_image_quality] OptionMessage custom_image_quality
         * @property {hbb.OptionMessage.BoolOption|null} [disable_audio] OptionMessage disable_audio
         * @property {hbb.OptionMessage.BoolOption|null} [disable_clipboard] OptionMessage disable_clipboard
         * @property {hbb.OptionMessage.BoolOption|null} [enable_file_transfer] OptionMessage enable_file_transfer
         * @property {hbb.ISupportedDecoding|null} [supported_decoding] OptionMessage supported_decoding
         * @property {number|null} [custom_fps] OptionMessage custom_fps
         * @property {hbb.OptionMessage.BoolOption|null} [disable_keyboard] OptionMessage disable_keyboard
         * @property {hbb.OptionMessage.BoolOption|null} [follow_remote_cursor] OptionMessage follow_remote_cursor
         * @property {hbb.OptionMessage.BoolOption|null} [follow_remote_window] OptionMessage follow_remote_window
         * @property {hbb.OptionMessage.BoolOption|null} [disable_camera] OptionMessage disable_camera
         * @property {hbb.OptionMessage.BoolOption|null} [terminal_persistent] OptionMessage terminal_persistent
         * @property {hbb.OptionMessage.BoolOption|null} [show_my_cursor] OptionMessage show_my_cursor
         */

        /**
         * Constructs a new OptionMessage.
         * @memberof hbb
         * @classdesc Represents an OptionMessage.
         * @implements IOptionMessage
         * @constructor
         * @param {hbb.IOptionMessage=} [properties] Properties to set
         */
        function OptionMessage(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * OptionMessage image_quality.
         * @member {hbb.ImageQuality} image_quality
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.image_quality = 0;

        /**
         * OptionMessage lock_after_session_end.
         * @member {hbb.OptionMessage.BoolOption} lock_after_session_end
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.lock_after_session_end = 0;

        /**
         * OptionMessage show_remote_cursor.
         * @member {hbb.OptionMessage.BoolOption} show_remote_cursor
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.show_remote_cursor = 0;

        /**
         * OptionMessage privacy_mode.
         * @member {hbb.OptionMessage.BoolOption} privacy_mode
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.privacy_mode = 0;

        /**
         * OptionMessage block_input.
         * @member {hbb.OptionMessage.BoolOption} block_input
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.block_input = 0;

        /**
         * OptionMessage custom_image_quality.
         * @member {number} custom_image_quality
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.custom_image_quality = 0;

        /**
         * OptionMessage disable_audio.
         * @member {hbb.OptionMessage.BoolOption} disable_audio
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.disable_audio = 0;

        /**
         * OptionMessage disable_clipboard.
         * @member {hbb.OptionMessage.BoolOption} disable_clipboard
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.disable_clipboard = 0;

        /**
         * OptionMessage enable_file_transfer.
         * @member {hbb.OptionMessage.BoolOption} enable_file_transfer
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.enable_file_transfer = 0;

        /**
         * OptionMessage supported_decoding.
         * @member {hbb.ISupportedDecoding|null|undefined} supported_decoding
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.supported_decoding = null;

        /**
         * OptionMessage custom_fps.
         * @member {number} custom_fps
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.custom_fps = 0;

        /**
         * OptionMessage disable_keyboard.
         * @member {hbb.OptionMessage.BoolOption} disable_keyboard
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.disable_keyboard = 0;

        /**
         * OptionMessage follow_remote_cursor.
         * @member {hbb.OptionMessage.BoolOption} follow_remote_cursor
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.follow_remote_cursor = 0;

        /**
         * OptionMessage follow_remote_window.
         * @member {hbb.OptionMessage.BoolOption} follow_remote_window
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.follow_remote_window = 0;

        /**
         * OptionMessage disable_camera.
         * @member {hbb.OptionMessage.BoolOption} disable_camera
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.disable_camera = 0;

        /**
         * OptionMessage terminal_persistent.
         * @member {hbb.OptionMessage.BoolOption} terminal_persistent
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.terminal_persistent = 0;

        /**
         * OptionMessage show_my_cursor.
         * @member {hbb.OptionMessage.BoolOption} show_my_cursor
         * @memberof hbb.OptionMessage
         * @instance
         */
        OptionMessage.prototype.show_my_cursor = 0;

        /**
         * Encodes the specified OptionMessage message. Does not implicitly {@link hbb.OptionMessage.verify|verify} messages.
         * @function encode
         * @memberof hbb.OptionMessage
         * @static
         * @param {hbb.IOptionMessage} message OptionMessage message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OptionMessage.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.image_quality != null && Object.hasOwnProperty.call(message, "image_quality"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.image_quality);
            if (message.lock_after_session_end != null && Object.hasOwnProperty.call(message, "lock_after_session_end"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.lock_after_session_end);
            if (message.show_remote_cursor != null && Object.hasOwnProperty.call(message, "show_remote_cursor"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.show_remote_cursor);
            if (message.privacy_mode != null && Object.hasOwnProperty.call(message, "privacy_mode"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.privacy_mode);
            if (message.block_input != null && Object.hasOwnProperty.call(message, "block_input"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.block_input);
            if (message.custom_image_quality != null && Object.hasOwnProperty.call(message, "custom_image_quality"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.custom_image_quality);
            if (message.disable_audio != null && Object.hasOwnProperty.call(message, "disable_audio"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.disable_audio);
            if (message.disable_clipboard != null && Object.hasOwnProperty.call(message, "disable_clipboard"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.disable_clipboard);
            if (message.enable_file_transfer != null && Object.hasOwnProperty.call(message, "enable_file_transfer"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.enable_file_transfer);
            if (message.supported_decoding != null && Object.hasOwnProperty.call(message, "supported_decoding"))
                $root.hbb.SupportedDecoding.encode(message.supported_decoding, writer.uint32(/* id 10, wireType 2 =*/82).fork(), q + 1).ldelim();
            if (message.custom_fps != null && Object.hasOwnProperty.call(message, "custom_fps"))
                writer.uint32(/* id 11, wireType 0 =*/88).int32(message.custom_fps);
            if (message.disable_keyboard != null && Object.hasOwnProperty.call(message, "disable_keyboard"))
                writer.uint32(/* id 12, wireType 0 =*/96).int32(message.disable_keyboard);
            if (message.follow_remote_cursor != null && Object.hasOwnProperty.call(message, "follow_remote_cursor"))
                writer.uint32(/* id 15, wireType 0 =*/120).int32(message.follow_remote_cursor);
            if (message.follow_remote_window != null && Object.hasOwnProperty.call(message, "follow_remote_window"))
                writer.uint32(/* id 16, wireType 0 =*/128).int32(message.follow_remote_window);
            if (message.disable_camera != null && Object.hasOwnProperty.call(message, "disable_camera"))
                writer.uint32(/* id 17, wireType 0 =*/136).int32(message.disable_camera);
            if (message.terminal_persistent != null && Object.hasOwnProperty.call(message, "terminal_persistent"))
                writer.uint32(/* id 18, wireType 0 =*/144).int32(message.terminal_persistent);
            if (message.show_my_cursor != null && Object.hasOwnProperty.call(message, "show_my_cursor"))
                writer.uint32(/* id 19, wireType 0 =*/152).int32(message.show_my_cursor);
            return writer;
        };

        /**
         * Decodes an OptionMessage message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.OptionMessage
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.OptionMessage} OptionMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OptionMessage.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.OptionMessage();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.image_quality = reader.int32();
                        break;
                    }
                case 2: {
                        message.lock_after_session_end = reader.int32();
                        break;
                    }
                case 3: {
                        message.show_remote_cursor = reader.int32();
                        break;
                    }
                case 4: {
                        message.privacy_mode = reader.int32();
                        break;
                    }
                case 5: {
                        message.block_input = reader.int32();
                        break;
                    }
                case 6: {
                        message.custom_image_quality = reader.int32();
                        break;
                    }
                case 7: {
                        message.disable_audio = reader.int32();
                        break;
                    }
                case 8: {
                        message.disable_clipboard = reader.int32();
                        break;
                    }
                case 9: {
                        message.enable_file_transfer = reader.int32();
                        break;
                    }
                case 10: {
                        message.supported_decoding = $root.hbb.SupportedDecoding.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 11: {
                        message.custom_fps = reader.int32();
                        break;
                    }
                case 12: {
                        message.disable_keyboard = reader.int32();
                        break;
                    }
                case 15: {
                        message.follow_remote_cursor = reader.int32();
                        break;
                    }
                case 16: {
                        message.follow_remote_window = reader.int32();
                        break;
                    }
                case 17: {
                        message.disable_camera = reader.int32();
                        break;
                    }
                case 18: {
                        message.terminal_persistent = reader.int32();
                        break;
                    }
                case 19: {
                        message.show_my_cursor = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for OptionMessage
         * @function getTypeUrl
         * @memberof hbb.OptionMessage
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        OptionMessage.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.OptionMessage";
        };

        /**
         * BoolOption enum.
         * @name hbb.OptionMessage.BoolOption
         * @enum {number}
         * @property {number} NotSet=0 NotSet value
         * @property {number} No=1 No value
         * @property {number} Yes=2 Yes value
         */
        OptionMessage.BoolOption = (function() {
            const valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "NotSet"] = 0;
            values[valuesById[1] = "No"] = 1;
            values[valuesById[2] = "Yes"] = 2;
            return values;
        })();

        return OptionMessage;
    })();

    hbb.TestDelay = (function() {

        /**
         * Properties of a TestDelay.
         * @memberof hbb
         * @interface ITestDelay
         * @property {number|null} [time] TestDelay time
         * @property {boolean|null} [from_client] TestDelay from_client
         * @property {number|null} [last_delay] TestDelay last_delay
         * @property {number|null} [target_bitrate] TestDelay target_bitrate
         */

        /**
         * Constructs a new TestDelay.
         * @memberof hbb
         * @classdesc Represents a TestDelay.
         * @implements ITestDelay
         * @constructor
         * @param {hbb.ITestDelay=} [properties] Properties to set
         */
        function TestDelay(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TestDelay time.
         * @member {number} time
         * @memberof hbb.TestDelay
         * @instance
         */
        TestDelay.prototype.time = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * TestDelay from_client.
         * @member {boolean} from_client
         * @memberof hbb.TestDelay
         * @instance
         */
        TestDelay.prototype.from_client = false;

        /**
         * TestDelay last_delay.
         * @member {number} last_delay
         * @memberof hbb.TestDelay
         * @instance
         */
        TestDelay.prototype.last_delay = 0;

        /**
         * TestDelay target_bitrate.
         * @member {number} target_bitrate
         * @memberof hbb.TestDelay
         * @instance
         */
        TestDelay.prototype.target_bitrate = 0;

        /**
         * Encodes the specified TestDelay message. Does not implicitly {@link hbb.TestDelay.verify|verify} messages.
         * @function encode
         * @memberof hbb.TestDelay
         * @static
         * @param {hbb.ITestDelay} message TestDelay message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TestDelay.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.time != null && Object.hasOwnProperty.call(message, "time"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.time);
            if (message.from_client != null && Object.hasOwnProperty.call(message, "from_client"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.from_client);
            if (message.last_delay != null && Object.hasOwnProperty.call(message, "last_delay"))
                writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.last_delay);
            if (message.target_bitrate != null && Object.hasOwnProperty.call(message, "target_bitrate"))
                writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.target_bitrate);
            return writer;
        };

        /**
         * Decodes a TestDelay message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TestDelay
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TestDelay} TestDelay
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TestDelay.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TestDelay();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.time = reader.int64();
                        break;
                    }
                case 2: {
                        message.from_client = reader.bool();
                        break;
                    }
                case 3: {
                        message.last_delay = reader.uint32();
                        break;
                    }
                case 4: {
                        message.target_bitrate = reader.uint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TestDelay
         * @function getTypeUrl
         * @memberof hbb.TestDelay
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TestDelay.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TestDelay";
        };

        return TestDelay;
    })();

    hbb.PublicKey = (function() {

        /**
         * Properties of a PublicKey.
         * @memberof hbb
         * @interface IPublicKey
         * @property {Uint8Array|null} [asymmetric_value] PublicKey asymmetric_value
         * @property {Uint8Array|null} [symmetric_value] PublicKey symmetric_value
         * @property {number|null} [kx_version] PublicKey kx_version
         */

        /**
         * Constructs a new PublicKey.
         * @memberof hbb
         * @classdesc Represents a PublicKey.
         * @implements IPublicKey
         * @constructor
         * @param {hbb.IPublicKey=} [properties] Properties to set
         */
        function PublicKey(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PublicKey asymmetric_value.
         * @member {Uint8Array} asymmetric_value
         * @memberof hbb.PublicKey
         * @instance
         */
        PublicKey.prototype.asymmetric_value = $util.newBuffer([]);

        /**
         * PublicKey symmetric_value.
         * @member {Uint8Array} symmetric_value
         * @memberof hbb.PublicKey
         * @instance
         */
        PublicKey.prototype.symmetric_value = $util.newBuffer([]);

        /**
         * PublicKey kx_version.
         * @member {number} kx_version
         * @memberof hbb.PublicKey
         * @instance
         */
        PublicKey.prototype.kx_version = 0;

        /**
         * Encodes the specified PublicKey message. Does not implicitly {@link hbb.PublicKey.verify|verify} messages.
         * @function encode
         * @memberof hbb.PublicKey
         * @static
         * @param {hbb.IPublicKey} message PublicKey message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PublicKey.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.asymmetric_value != null && Object.hasOwnProperty.call(message, "asymmetric_value"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.asymmetric_value);
            if (message.symmetric_value != null && Object.hasOwnProperty.call(message, "symmetric_value"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.symmetric_value);
            if (message.kx_version != null && Object.hasOwnProperty.call(message, "kx_version"))
                writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.kx_version);
            return writer;
        };

        /**
         * Decodes a PublicKey message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PublicKey
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PublicKey} PublicKey
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PublicKey.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PublicKey();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.asymmetric_value = reader.bytes();
                        break;
                    }
                case 2: {
                        message.symmetric_value = reader.bytes();
                        break;
                    }
                case 3: {
                        message.kx_version = reader.uint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PublicKey
         * @function getTypeUrl
         * @memberof hbb.PublicKey
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PublicKey.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PublicKey";
        };

        return PublicKey;
    })();

    hbb.SignedId = (function() {

        /**
         * Properties of a SignedId.
         * @memberof hbb
         * @interface ISignedId
         * @property {Uint8Array|null} [id] SignedId id
         */

        /**
         * Constructs a new SignedId.
         * @memberof hbb
         * @classdesc Represents a SignedId.
         * @implements ISignedId
         * @constructor
         * @param {hbb.ISignedId=} [properties] Properties to set
         */
        function SignedId(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SignedId id.
         * @member {Uint8Array} id
         * @memberof hbb.SignedId
         * @instance
         */
        SignedId.prototype.id = $util.newBuffer([]);

        /**
         * Encodes the specified SignedId message. Does not implicitly {@link hbb.SignedId.verify|verify} messages.
         * @function encode
         * @memberof hbb.SignedId
         * @static
         * @param {hbb.ISignedId} message SignedId message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SignedId.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.id);
            return writer;
        };

        /**
         * Decodes a SignedId message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.SignedId
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.SignedId} SignedId
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SignedId.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.SignedId();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for SignedId
         * @function getTypeUrl
         * @memberof hbb.SignedId
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SignedId.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.SignedId";
        };

        return SignedId;
    })();

    hbb.AudioFormat = (function() {

        /**
         * Properties of an AudioFormat.
         * @memberof hbb
         * @interface IAudioFormat
         * @property {number|null} [sample_rate] AudioFormat sample_rate
         * @property {number|null} [channels] AudioFormat channels
         */

        /**
         * Constructs a new AudioFormat.
         * @memberof hbb
         * @classdesc Represents an AudioFormat.
         * @implements IAudioFormat
         * @constructor
         * @param {hbb.IAudioFormat=} [properties] Properties to set
         */
        function AudioFormat(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * AudioFormat sample_rate.
         * @member {number} sample_rate
         * @memberof hbb.AudioFormat
         * @instance
         */
        AudioFormat.prototype.sample_rate = 0;

        /**
         * AudioFormat channels.
         * @member {number} channels
         * @memberof hbb.AudioFormat
         * @instance
         */
        AudioFormat.prototype.channels = 0;

        /**
         * Encodes the specified AudioFormat message. Does not implicitly {@link hbb.AudioFormat.verify|verify} messages.
         * @function encode
         * @memberof hbb.AudioFormat
         * @static
         * @param {hbb.IAudioFormat} message AudioFormat message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AudioFormat.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.sample_rate != null && Object.hasOwnProperty.call(message, "sample_rate"))
                writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.sample_rate);
            if (message.channels != null && Object.hasOwnProperty.call(message, "channels"))
                writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.channels);
            return writer;
        };

        /**
         * Decodes an AudioFormat message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.AudioFormat
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.AudioFormat} AudioFormat
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AudioFormat.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.AudioFormat();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.sample_rate = reader.uint32();
                        break;
                    }
                case 2: {
                        message.channels = reader.uint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for AudioFormat
         * @function getTypeUrl
         * @memberof hbb.AudioFormat
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        AudioFormat.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.AudioFormat";
        };

        return AudioFormat;
    })();

    hbb.AudioFrame = (function() {

        /**
         * Properties of an AudioFrame.
         * @memberof hbb
         * @interface IAudioFrame
         * @property {Uint8Array|null} [data] AudioFrame data
         */

        /**
         * Constructs a new AudioFrame.
         * @memberof hbb
         * @classdesc Represents an AudioFrame.
         * @implements IAudioFrame
         * @constructor
         * @param {hbb.IAudioFrame=} [properties] Properties to set
         */
        function AudioFrame(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * AudioFrame data.
         * @member {Uint8Array} data
         * @memberof hbb.AudioFrame
         * @instance
         */
        AudioFrame.prototype.data = $util.newBuffer([]);

        /**
         * Encodes the specified AudioFrame message. Does not implicitly {@link hbb.AudioFrame.verify|verify} messages.
         * @function encode
         * @memberof hbb.AudioFrame
         * @static
         * @param {hbb.IAudioFrame} message AudioFrame message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AudioFrame.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.data);
            return writer;
        };

        /**
         * Decodes an AudioFrame message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.AudioFrame
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.AudioFrame} AudioFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AudioFrame.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.AudioFrame();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.data = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for AudioFrame
         * @function getTypeUrl
         * @memberof hbb.AudioFrame
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        AudioFrame.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.AudioFrame";
        };

        return AudioFrame;
    })();

    hbb.MessageBox = (function() {

        /**
         * Properties of a MessageBox.
         * @memberof hbb
         * @interface IMessageBox
         * @property {string|null} [msgtype] MessageBox msgtype
         * @property {string|null} [title] MessageBox title
         * @property {string|null} [text] MessageBox text
         * @property {string|null} [link] MessageBox link
         */

        /**
         * Constructs a new MessageBox.
         * @memberof hbb
         * @classdesc Represents a MessageBox.
         * @implements IMessageBox
         * @constructor
         * @param {hbb.IMessageBox=} [properties] Properties to set
         */
        function MessageBox(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MessageBox msgtype.
         * @member {string} msgtype
         * @memberof hbb.MessageBox
         * @instance
         */
        MessageBox.prototype.msgtype = "";

        /**
         * MessageBox title.
         * @member {string} title
         * @memberof hbb.MessageBox
         * @instance
         */
        MessageBox.prototype.title = "";

        /**
         * MessageBox text.
         * @member {string} text
         * @memberof hbb.MessageBox
         * @instance
         */
        MessageBox.prototype.text = "";

        /**
         * MessageBox link.
         * @member {string} link
         * @memberof hbb.MessageBox
         * @instance
         */
        MessageBox.prototype.link = "";

        /**
         * Encodes the specified MessageBox message. Does not implicitly {@link hbb.MessageBox.verify|verify} messages.
         * @function encode
         * @memberof hbb.MessageBox
         * @static
         * @param {hbb.IMessageBox} message MessageBox message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MessageBox.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.msgtype != null && Object.hasOwnProperty.call(message, "msgtype"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.msgtype);
            if (message.title != null && Object.hasOwnProperty.call(message, "title"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.title);
            if (message.text != null && Object.hasOwnProperty.call(message, "text"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.text);
            if (message.link != null && Object.hasOwnProperty.call(message, "link"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.link);
            return writer;
        };

        /**
         * Decodes a MessageBox message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.MessageBox
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.MessageBox} MessageBox
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MessageBox.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.MessageBox();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.msgtype = reader.string();
                        break;
                    }
                case 2: {
                        message.title = reader.string();
                        break;
                    }
                case 3: {
                        message.text = reader.string();
                        break;
                    }
                case 4: {
                        message.link = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for MessageBox
         * @function getTypeUrl
         * @memberof hbb.MessageBox
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        MessageBox.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.MessageBox";
        };

        return MessageBox;
    })();

    hbb.BackNotification = (function() {

        /**
         * Properties of a BackNotification.
         * @memberof hbb
         * @interface IBackNotification
         * @property {hbb.BackNotification.PrivacyModeState|null} [privacy_mode_state] BackNotification privacy_mode_state
         * @property {hbb.BackNotification.BlockInputState|null} [block_input_state] BackNotification block_input_state
         * @property {string|null} [details] BackNotification details
         * @property {string|null} [impl_key] BackNotification impl_key
         */

        /**
         * Constructs a new BackNotification.
         * @memberof hbb
         * @classdesc Represents a BackNotification.
         * @implements IBackNotification
         * @constructor
         * @param {hbb.IBackNotification=} [properties] Properties to set
         */
        function BackNotification(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * BackNotification privacy_mode_state.
         * @member {hbb.BackNotification.PrivacyModeState|null|undefined} privacy_mode_state
         * @memberof hbb.BackNotification
         * @instance
         */
        BackNotification.prototype.privacy_mode_state = null;

        /**
         * BackNotification block_input_state.
         * @member {hbb.BackNotification.BlockInputState|null|undefined} block_input_state
         * @memberof hbb.BackNotification
         * @instance
         */
        BackNotification.prototype.block_input_state = null;

        /**
         * BackNotification details.
         * @member {string} details
         * @memberof hbb.BackNotification
         * @instance
         */
        BackNotification.prototype.details = "";

        /**
         * BackNotification impl_key.
         * @member {string} impl_key
         * @memberof hbb.BackNotification
         * @instance
         */
        BackNotification.prototype.impl_key = "";

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * BackNotification union.
         * @member {"privacy_mode_state"|"block_input_state"|undefined} union
         * @memberof hbb.BackNotification
         * @instance
         */
        Object.defineProperty(BackNotification.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["privacy_mode_state", "block_input_state"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified BackNotification message. Does not implicitly {@link hbb.BackNotification.verify|verify} messages.
         * @function encode
         * @memberof hbb.BackNotification
         * @static
         * @param {hbb.IBackNotification} message BackNotification message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BackNotification.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.privacy_mode_state != null && Object.hasOwnProperty.call(message, "privacy_mode_state"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.privacy_mode_state);
            if (message.block_input_state != null && Object.hasOwnProperty.call(message, "block_input_state"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.block_input_state);
            if (message.details != null && Object.hasOwnProperty.call(message, "details"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.details);
            if (message.impl_key != null && Object.hasOwnProperty.call(message, "impl_key"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.impl_key);
            return writer;
        };

        /**
         * Decodes a BackNotification message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.BackNotification
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.BackNotification} BackNotification
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BackNotification.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.BackNotification();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.privacy_mode_state = reader.int32();
                        break;
                    }
                case 2: {
                        message.block_input_state = reader.int32();
                        break;
                    }
                case 3: {
                        message.details = reader.string();
                        break;
                    }
                case 4: {
                        message.impl_key = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for BackNotification
         * @function getTypeUrl
         * @memberof hbb.BackNotification
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        BackNotification.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.BackNotification";
        };

        /**
         * BlockInputState enum.
         * @name hbb.BackNotification.BlockInputState
         * @enum {number}
         * @property {number} BlkStateUnknown=0 BlkStateUnknown value
         * @property {number} BlkOnSucceeded=2 BlkOnSucceeded value
         * @property {number} BlkOnFailed=3 BlkOnFailed value
         * @property {number} BlkOffSucceeded=4 BlkOffSucceeded value
         * @property {number} BlkOffFailed=5 BlkOffFailed value
         */
        BackNotification.BlockInputState = (function() {
            const valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "BlkStateUnknown"] = 0;
            values[valuesById[2] = "BlkOnSucceeded"] = 2;
            values[valuesById[3] = "BlkOnFailed"] = 3;
            values[valuesById[4] = "BlkOffSucceeded"] = 4;
            values[valuesById[5] = "BlkOffFailed"] = 5;
            return values;
        })();

        /**
         * PrivacyModeState enum.
         * @name hbb.BackNotification.PrivacyModeState
         * @enum {number}
         * @property {number} PrvStateUnknown=0 PrvStateUnknown value
         * @property {number} PrvOnByOther=2 PrvOnByOther value
         * @property {number} PrvNotSupported=3 PrvNotSupported value
         * @property {number} PrvOnSucceeded=4 PrvOnSucceeded value
         * @property {number} PrvOnFailedDenied=5 PrvOnFailedDenied value
         * @property {number} PrvOnFailedPlugin=6 PrvOnFailedPlugin value
         * @property {number} PrvOnFailed=7 PrvOnFailed value
         * @property {number} PrvOffSucceeded=8 PrvOffSucceeded value
         * @property {number} PrvOffByPeer=9 PrvOffByPeer value
         * @property {number} PrvOffFailed=10 PrvOffFailed value
         * @property {number} PrvOffUnknown=11 PrvOffUnknown value
         */
        BackNotification.PrivacyModeState = (function() {
            const valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "PrvStateUnknown"] = 0;
            values[valuesById[2] = "PrvOnByOther"] = 2;
            values[valuesById[3] = "PrvNotSupported"] = 3;
            values[valuesById[4] = "PrvOnSucceeded"] = 4;
            values[valuesById[5] = "PrvOnFailedDenied"] = 5;
            values[valuesById[6] = "PrvOnFailedPlugin"] = 6;
            values[valuesById[7] = "PrvOnFailed"] = 7;
            values[valuesById[8] = "PrvOffSucceeded"] = 8;
            values[valuesById[9] = "PrvOffByPeer"] = 9;
            values[valuesById[10] = "PrvOffFailed"] = 10;
            values[valuesById[11] = "PrvOffUnknown"] = 11;
            return values;
        })();

        return BackNotification;
    })();

    hbb.ElevationRequestWithLogon = (function() {

        /**
         * Properties of an ElevationRequestWithLogon.
         * @memberof hbb
         * @interface IElevationRequestWithLogon
         * @property {string|null} [username] ElevationRequestWithLogon username
         * @property {string|null} [password] ElevationRequestWithLogon password
         */

        /**
         * Constructs a new ElevationRequestWithLogon.
         * @memberof hbb
         * @classdesc Represents an ElevationRequestWithLogon.
         * @implements IElevationRequestWithLogon
         * @constructor
         * @param {hbb.IElevationRequestWithLogon=} [properties] Properties to set
         */
        function ElevationRequestWithLogon(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ElevationRequestWithLogon username.
         * @member {string} username
         * @memberof hbb.ElevationRequestWithLogon
         * @instance
         */
        ElevationRequestWithLogon.prototype.username = "";

        /**
         * ElevationRequestWithLogon password.
         * @member {string} password
         * @memberof hbb.ElevationRequestWithLogon
         * @instance
         */
        ElevationRequestWithLogon.prototype.password = "";

        /**
         * Encodes the specified ElevationRequestWithLogon message. Does not implicitly {@link hbb.ElevationRequestWithLogon.verify|verify} messages.
         * @function encode
         * @memberof hbb.ElevationRequestWithLogon
         * @static
         * @param {hbb.IElevationRequestWithLogon} message ElevationRequestWithLogon message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ElevationRequestWithLogon.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.username != null && Object.hasOwnProperty.call(message, "username"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.username);
            if (message.password != null && Object.hasOwnProperty.call(message, "password"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.password);
            return writer;
        };

        /**
         * Decodes an ElevationRequestWithLogon message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ElevationRequestWithLogon
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ElevationRequestWithLogon} ElevationRequestWithLogon
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ElevationRequestWithLogon.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ElevationRequestWithLogon();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.username = reader.string();
                        break;
                    }
                case 2: {
                        message.password = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ElevationRequestWithLogon
         * @function getTypeUrl
         * @memberof hbb.ElevationRequestWithLogon
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ElevationRequestWithLogon.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ElevationRequestWithLogon";
        };

        return ElevationRequestWithLogon;
    })();

    hbb.ElevationRequest = (function() {

        /**
         * Properties of an ElevationRequest.
         * @memberof hbb
         * @interface IElevationRequest
         * @property {boolean|null} [direct] ElevationRequest direct
         * @property {hbb.IElevationRequestWithLogon|null} [logon] ElevationRequest logon
         */

        /**
         * Constructs a new ElevationRequest.
         * @memberof hbb
         * @classdesc Represents an ElevationRequest.
         * @implements IElevationRequest
         * @constructor
         * @param {hbb.IElevationRequest=} [properties] Properties to set
         */
        function ElevationRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ElevationRequest direct.
         * @member {boolean|null|undefined} direct
         * @memberof hbb.ElevationRequest
         * @instance
         */
        ElevationRequest.prototype.direct = null;

        /**
         * ElevationRequest logon.
         * @member {hbb.IElevationRequestWithLogon|null|undefined} logon
         * @memberof hbb.ElevationRequest
         * @instance
         */
        ElevationRequest.prototype.logon = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * ElevationRequest union.
         * @member {"direct"|"logon"|undefined} union
         * @memberof hbb.ElevationRequest
         * @instance
         */
        Object.defineProperty(ElevationRequest.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["direct", "logon"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified ElevationRequest message. Does not implicitly {@link hbb.ElevationRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.ElevationRequest
         * @static
         * @param {hbb.IElevationRequest} message ElevationRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ElevationRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.direct != null && Object.hasOwnProperty.call(message, "direct"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.direct);
            if (message.logon != null && Object.hasOwnProperty.call(message, "logon"))
                $root.hbb.ElevationRequestWithLogon.encode(message.logon, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes an ElevationRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ElevationRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ElevationRequest} ElevationRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ElevationRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ElevationRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.direct = reader.bool();
                        break;
                    }
                case 2: {
                        message.logon = $root.hbb.ElevationRequestWithLogon.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ElevationRequest
         * @function getTypeUrl
         * @memberof hbb.ElevationRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ElevationRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ElevationRequest";
        };

        return ElevationRequest;
    })();

    hbb.SwitchSidesRequest = (function() {

        /**
         * Properties of a SwitchSidesRequest.
         * @memberof hbb
         * @interface ISwitchSidesRequest
         * @property {Uint8Array|null} [uuid] SwitchSidesRequest uuid
         */

        /**
         * Constructs a new SwitchSidesRequest.
         * @memberof hbb
         * @classdesc Represents a SwitchSidesRequest.
         * @implements ISwitchSidesRequest
         * @constructor
         * @param {hbb.ISwitchSidesRequest=} [properties] Properties to set
         */
        function SwitchSidesRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SwitchSidesRequest uuid.
         * @member {Uint8Array} uuid
         * @memberof hbb.SwitchSidesRequest
         * @instance
         */
        SwitchSidesRequest.prototype.uuid = $util.newBuffer([]);

        /**
         * Encodes the specified SwitchSidesRequest message. Does not implicitly {@link hbb.SwitchSidesRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.SwitchSidesRequest
         * @static
         * @param {hbb.ISwitchSidesRequest} message SwitchSidesRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SwitchSidesRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.uuid != null && Object.hasOwnProperty.call(message, "uuid"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.uuid);
            return writer;
        };

        /**
         * Decodes a SwitchSidesRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.SwitchSidesRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.SwitchSidesRequest} SwitchSidesRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SwitchSidesRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.SwitchSidesRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.uuid = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for SwitchSidesRequest
         * @function getTypeUrl
         * @memberof hbb.SwitchSidesRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SwitchSidesRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.SwitchSidesRequest";
        };

        return SwitchSidesRequest;
    })();

    hbb.SwitchSidesResponse = (function() {

        /**
         * Properties of a SwitchSidesResponse.
         * @memberof hbb
         * @interface ISwitchSidesResponse
         * @property {Uint8Array|null} [uuid] SwitchSidesResponse uuid
         * @property {hbb.ILoginRequest|null} [lr] SwitchSidesResponse lr
         */

        /**
         * Constructs a new SwitchSidesResponse.
         * @memberof hbb
         * @classdesc Represents a SwitchSidesResponse.
         * @implements ISwitchSidesResponse
         * @constructor
         * @param {hbb.ISwitchSidesResponse=} [properties] Properties to set
         */
        function SwitchSidesResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SwitchSidesResponse uuid.
         * @member {Uint8Array} uuid
         * @memberof hbb.SwitchSidesResponse
         * @instance
         */
        SwitchSidesResponse.prototype.uuid = $util.newBuffer([]);

        /**
         * SwitchSidesResponse lr.
         * @member {hbb.ILoginRequest|null|undefined} lr
         * @memberof hbb.SwitchSidesResponse
         * @instance
         */
        SwitchSidesResponse.prototype.lr = null;

        /**
         * Encodes the specified SwitchSidesResponse message. Does not implicitly {@link hbb.SwitchSidesResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.SwitchSidesResponse
         * @static
         * @param {hbb.ISwitchSidesResponse} message SwitchSidesResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SwitchSidesResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.uuid != null && Object.hasOwnProperty.call(message, "uuid"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.uuid);
            if (message.lr != null && Object.hasOwnProperty.call(message, "lr"))
                $root.hbb.LoginRequest.encode(message.lr, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a SwitchSidesResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.SwitchSidesResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.SwitchSidesResponse} SwitchSidesResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SwitchSidesResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.SwitchSidesResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.uuid = reader.bytes();
                        break;
                    }
                case 2: {
                        message.lr = $root.hbb.LoginRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for SwitchSidesResponse
         * @function getTypeUrl
         * @memberof hbb.SwitchSidesResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SwitchSidesResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.SwitchSidesResponse";
        };

        return SwitchSidesResponse;
    })();

    hbb.SwitchBack = (function() {

        /**
         * Properties of a SwitchBack.
         * @memberof hbb
         * @interface ISwitchBack
         */

        /**
         * Constructs a new SwitchBack.
         * @memberof hbb
         * @classdesc Represents a SwitchBack.
         * @implements ISwitchBack
         * @constructor
         * @param {hbb.ISwitchBack=} [properties] Properties to set
         */
        function SwitchBack(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Encodes the specified SwitchBack message. Does not implicitly {@link hbb.SwitchBack.verify|verify} messages.
         * @function encode
         * @memberof hbb.SwitchBack
         * @static
         * @param {hbb.ISwitchBack} message SwitchBack message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SwitchBack.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            return writer;
        };

        /**
         * Decodes a SwitchBack message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.SwitchBack
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.SwitchBack} SwitchBack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SwitchBack.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.SwitchBack();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for SwitchBack
         * @function getTypeUrl
         * @memberof hbb.SwitchBack
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SwitchBack.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.SwitchBack";
        };

        return SwitchBack;
    })();

    hbb.PluginRequest = (function() {

        /**
         * Properties of a PluginRequest.
         * @memberof hbb
         * @interface IPluginRequest
         * @property {string|null} [id] PluginRequest id
         * @property {Uint8Array|null} [content] PluginRequest content
         */

        /**
         * Constructs a new PluginRequest.
         * @memberof hbb
         * @classdesc Represents a PluginRequest.
         * @implements IPluginRequest
         * @constructor
         * @param {hbb.IPluginRequest=} [properties] Properties to set
         */
        function PluginRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PluginRequest id.
         * @member {string} id
         * @memberof hbb.PluginRequest
         * @instance
         */
        PluginRequest.prototype.id = "";

        /**
         * PluginRequest content.
         * @member {Uint8Array} content
         * @memberof hbb.PluginRequest
         * @instance
         */
        PluginRequest.prototype.content = $util.newBuffer([]);

        /**
         * Encodes the specified PluginRequest message. Does not implicitly {@link hbb.PluginRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.PluginRequest
         * @static
         * @param {hbb.IPluginRequest} message PluginRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PluginRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.content);
            return writer;
        };

        /**
         * Decodes a PluginRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PluginRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PluginRequest} PluginRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PluginRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PluginRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                case 2: {
                        message.content = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PluginRequest
         * @function getTypeUrl
         * @memberof hbb.PluginRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PluginRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PluginRequest";
        };

        return PluginRequest;
    })();

    hbb.PluginFailure = (function() {

        /**
         * Properties of a PluginFailure.
         * @memberof hbb
         * @interface IPluginFailure
         * @property {string|null} [id] PluginFailure id
         * @property {string|null} [name] PluginFailure name
         * @property {string|null} [msg] PluginFailure msg
         */

        /**
         * Constructs a new PluginFailure.
         * @memberof hbb
         * @classdesc Represents a PluginFailure.
         * @implements IPluginFailure
         * @constructor
         * @param {hbb.IPluginFailure=} [properties] Properties to set
         */
        function PluginFailure(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PluginFailure id.
         * @member {string} id
         * @memberof hbb.PluginFailure
         * @instance
         */
        PluginFailure.prototype.id = "";

        /**
         * PluginFailure name.
         * @member {string} name
         * @memberof hbb.PluginFailure
         * @instance
         */
        PluginFailure.prototype.name = "";

        /**
         * PluginFailure msg.
         * @member {string} msg
         * @memberof hbb.PluginFailure
         * @instance
         */
        PluginFailure.prototype.msg = "";

        /**
         * Encodes the specified PluginFailure message. Does not implicitly {@link hbb.PluginFailure.verify|verify} messages.
         * @function encode
         * @memberof hbb.PluginFailure
         * @static
         * @param {hbb.IPluginFailure} message PluginFailure message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PluginFailure.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.msg);
            return writer;
        };

        /**
         * Decodes a PluginFailure message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PluginFailure
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PluginFailure} PluginFailure
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PluginFailure.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PluginFailure();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                case 2: {
                        message.name = reader.string();
                        break;
                    }
                case 3: {
                        message.msg = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PluginFailure
         * @function getTypeUrl
         * @memberof hbb.PluginFailure
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PluginFailure.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PluginFailure";
        };

        return PluginFailure;
    })();

    hbb.WindowsSessions = (function() {

        /**
         * Properties of a WindowsSessions.
         * @memberof hbb
         * @interface IWindowsSessions
         * @property {Array.<hbb.IWindowsSession>|null} [sessions] WindowsSessions sessions
         * @property {number|null} [current_sid] WindowsSessions current_sid
         */

        /**
         * Constructs a new WindowsSessions.
         * @memberof hbb
         * @classdesc Represents a WindowsSessions.
         * @implements IWindowsSessions
         * @constructor
         * @param {hbb.IWindowsSessions=} [properties] Properties to set
         */
        function WindowsSessions(properties) {
            this.sessions = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * WindowsSessions sessions.
         * @member {Array.<hbb.IWindowsSession>} sessions
         * @memberof hbb.WindowsSessions
         * @instance
         */
        WindowsSessions.prototype.sessions = $util.emptyArray;

        /**
         * WindowsSessions current_sid.
         * @member {number} current_sid
         * @memberof hbb.WindowsSessions
         * @instance
         */
        WindowsSessions.prototype.current_sid = 0;

        /**
         * Encodes the specified WindowsSessions message. Does not implicitly {@link hbb.WindowsSessions.verify|verify} messages.
         * @function encode
         * @memberof hbb.WindowsSessions
         * @static
         * @param {hbb.IWindowsSessions} message WindowsSessions message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        WindowsSessions.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.sessions != null && message.sessions.length)
                for (let i = 0; i < message.sessions.length; ++i)
                    $root.hbb.WindowsSession.encode(message.sessions[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            if (message.current_sid != null && Object.hasOwnProperty.call(message, "current_sid"))
                writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.current_sid);
            return writer;
        };

        /**
         * Decodes a WindowsSessions message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.WindowsSessions
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.WindowsSessions} WindowsSessions
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        WindowsSessions.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.WindowsSessions();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        if (!(message.sessions && message.sessions.length))
                            message.sessions = [];
                        message.sessions.push($root.hbb.WindowsSession.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 2: {
                        message.current_sid = reader.uint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for WindowsSessions
         * @function getTypeUrl
         * @memberof hbb.WindowsSessions
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        WindowsSessions.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.WindowsSessions";
        };

        return WindowsSessions;
    })();

    hbb.MessageQuery = (function() {

        /**
         * Properties of a MessageQuery.
         * @memberof hbb
         * @interface IMessageQuery
         * @property {number|null} [switch_display] MessageQuery switch_display
         */

        /**
         * Constructs a new MessageQuery.
         * @memberof hbb
         * @classdesc Represents a MessageQuery.
         * @implements IMessageQuery
         * @constructor
         * @param {hbb.IMessageQuery=} [properties] Properties to set
         */
        function MessageQuery(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MessageQuery switch_display.
         * @member {number} switch_display
         * @memberof hbb.MessageQuery
         * @instance
         */
        MessageQuery.prototype.switch_display = 0;

        /**
         * Encodes the specified MessageQuery message. Does not implicitly {@link hbb.MessageQuery.verify|verify} messages.
         * @function encode
         * @memberof hbb.MessageQuery
         * @static
         * @param {hbb.IMessageQuery} message MessageQuery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MessageQuery.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.switch_display != null && Object.hasOwnProperty.call(message, "switch_display"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.switch_display);
            return writer;
        };

        /**
         * Decodes a MessageQuery message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.MessageQuery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.MessageQuery} MessageQuery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MessageQuery.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.MessageQuery();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.switch_display = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for MessageQuery
         * @function getTypeUrl
         * @memberof hbb.MessageQuery
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        MessageQuery.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.MessageQuery";
        };

        return MessageQuery;
    })();

    hbb.Misc = (function() {

        /**
         * Properties of a Misc.
         * @memberof hbb
         * @interface IMisc
         * @property {hbb.IChatMessage|null} [chat_message] Misc chat_message
         * @property {hbb.ISwitchDisplay|null} [switch_display] Misc switch_display
         * @property {hbb.IPermissionInfo|null} [permission_info] Misc permission_info
         * @property {hbb.IOptionMessage|null} [option] Misc option
         * @property {hbb.IAudioFormat|null} [audio_format] Misc audio_format
         * @property {string|null} [close_reason] Misc close_reason
         * @property {boolean|null} [refresh_video] Misc refresh_video
         * @property {boolean|null} [video_received] Misc video_received
         * @property {hbb.IBackNotification|null} [back_notification] Misc back_notification
         * @property {boolean|null} [restart_remote_device] Misc restart_remote_device
         * @property {boolean|null} [uac] Misc uac
         * @property {boolean|null} [foreground_window_elevated] Misc foreground_window_elevated
         * @property {boolean|null} [stop_service] Misc stop_service
         * @property {hbb.IElevationRequest|null} [elevation_request] Misc elevation_request
         * @property {string|null} [elevation_response] Misc elevation_response
         * @property {boolean|null} [portable_service_running] Misc portable_service_running
         * @property {hbb.ISwitchSidesRequest|null} [switch_sides_request] Misc switch_sides_request
         * @property {hbb.ISwitchBack|null} [switch_back] Misc switch_back
         * @property {hbb.IResolution|null} [change_resolution] Misc change_resolution
         * @property {hbb.IPluginRequest|null} [plugin_request] Misc plugin_request
         * @property {hbb.IPluginFailure|null} [plugin_failure] Misc plugin_failure
         * @property {number|null} [full_speed_fps] Misc full_speed_fps
         * @property {number|null} [auto_adjust_fps] Misc auto_adjust_fps
         * @property {boolean|null} [client_record_status] Misc client_record_status
         * @property {hbb.ICaptureDisplays|null} [capture_displays] Misc capture_displays
         * @property {number|null} [refresh_video_display] Misc refresh_video_display
         * @property {hbb.IToggleVirtualDisplay|null} [toggle_virtual_display] Misc toggle_virtual_display
         * @property {hbb.ITogglePrivacyMode|null} [toggle_privacy_mode] Misc toggle_privacy_mode
         * @property {hbb.ISupportedEncoding|null} [supported_encoding] Misc supported_encoding
         * @property {number|null} [selected_sid] Misc selected_sid
         * @property {hbb.IDisplayResolution|null} [change_display_resolution] Misc change_display_resolution
         * @property {hbb.IMessageQuery|null} [message_query] Misc message_query
         * @property {number|null} [follow_current_display] Misc follow_current_display
         * @property {number|null} [request_cursor_data] Misc request_cursor_data
         */

        /**
         * Constructs a new Misc.
         * @memberof hbb
         * @classdesc Represents a Misc.
         * @implements IMisc
         * @constructor
         * @param {hbb.IMisc=} [properties] Properties to set
         */
        function Misc(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Misc chat_message.
         * @member {hbb.IChatMessage|null|undefined} chat_message
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.chat_message = null;

        /**
         * Misc switch_display.
         * @member {hbb.ISwitchDisplay|null|undefined} switch_display
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.switch_display = null;

        /**
         * Misc permission_info.
         * @member {hbb.IPermissionInfo|null|undefined} permission_info
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.permission_info = null;

        /**
         * Misc option.
         * @member {hbb.IOptionMessage|null|undefined} option
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.option = null;

        /**
         * Misc audio_format.
         * @member {hbb.IAudioFormat|null|undefined} audio_format
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.audio_format = null;

        /**
         * Misc close_reason.
         * @member {string|null|undefined} close_reason
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.close_reason = null;

        /**
         * Misc refresh_video.
         * @member {boolean|null|undefined} refresh_video
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.refresh_video = null;

        /**
         * Misc video_received.
         * @member {boolean|null|undefined} video_received
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.video_received = null;

        /**
         * Misc back_notification.
         * @member {hbb.IBackNotification|null|undefined} back_notification
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.back_notification = null;

        /**
         * Misc restart_remote_device.
         * @member {boolean|null|undefined} restart_remote_device
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.restart_remote_device = null;

        /**
         * Misc uac.
         * @member {boolean|null|undefined} uac
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.uac = null;

        /**
         * Misc foreground_window_elevated.
         * @member {boolean|null|undefined} foreground_window_elevated
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.foreground_window_elevated = null;

        /**
         * Misc stop_service.
         * @member {boolean|null|undefined} stop_service
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.stop_service = null;

        /**
         * Misc elevation_request.
         * @member {hbb.IElevationRequest|null|undefined} elevation_request
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.elevation_request = null;

        /**
         * Misc elevation_response.
         * @member {string|null|undefined} elevation_response
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.elevation_response = null;

        /**
         * Misc portable_service_running.
         * @member {boolean|null|undefined} portable_service_running
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.portable_service_running = null;

        /**
         * Misc switch_sides_request.
         * @member {hbb.ISwitchSidesRequest|null|undefined} switch_sides_request
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.switch_sides_request = null;

        /**
         * Misc switch_back.
         * @member {hbb.ISwitchBack|null|undefined} switch_back
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.switch_back = null;

        /**
         * Misc change_resolution.
         * @member {hbb.IResolution|null|undefined} change_resolution
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.change_resolution = null;

        /**
         * Misc plugin_request.
         * @member {hbb.IPluginRequest|null|undefined} plugin_request
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.plugin_request = null;

        /**
         * Misc plugin_failure.
         * @member {hbb.IPluginFailure|null|undefined} plugin_failure
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.plugin_failure = null;

        /**
         * Misc full_speed_fps.
         * @member {number|null|undefined} full_speed_fps
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.full_speed_fps = null;

        /**
         * Misc auto_adjust_fps.
         * @member {number|null|undefined} auto_adjust_fps
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.auto_adjust_fps = null;

        /**
         * Misc client_record_status.
         * @member {boolean|null|undefined} client_record_status
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.client_record_status = null;

        /**
         * Misc capture_displays.
         * @member {hbb.ICaptureDisplays|null|undefined} capture_displays
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.capture_displays = null;

        /**
         * Misc refresh_video_display.
         * @member {number|null|undefined} refresh_video_display
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.refresh_video_display = null;

        /**
         * Misc toggle_virtual_display.
         * @member {hbb.IToggleVirtualDisplay|null|undefined} toggle_virtual_display
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.toggle_virtual_display = null;

        /**
         * Misc toggle_privacy_mode.
         * @member {hbb.ITogglePrivacyMode|null|undefined} toggle_privacy_mode
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.toggle_privacy_mode = null;

        /**
         * Misc supported_encoding.
         * @member {hbb.ISupportedEncoding|null|undefined} supported_encoding
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.supported_encoding = null;

        /**
         * Misc selected_sid.
         * @member {number|null|undefined} selected_sid
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.selected_sid = null;

        /**
         * Misc change_display_resolution.
         * @member {hbb.IDisplayResolution|null|undefined} change_display_resolution
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.change_display_resolution = null;

        /**
         * Misc message_query.
         * @member {hbb.IMessageQuery|null|undefined} message_query
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.message_query = null;

        /**
         * Misc follow_current_display.
         * @member {number|null|undefined} follow_current_display
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.follow_current_display = null;

        /**
         * Misc request_cursor_data.
         * @member {number|null|undefined} request_cursor_data
         * @memberof hbb.Misc
         * @instance
         */
        Misc.prototype.request_cursor_data = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * Misc union.
         * @member {"chat_message"|"switch_display"|"permission_info"|"option"|"audio_format"|"close_reason"|"refresh_video"|"video_received"|"back_notification"|"restart_remote_device"|"uac"|"foreground_window_elevated"|"stop_service"|"elevation_request"|"elevation_response"|"portable_service_running"|"switch_sides_request"|"switch_back"|"change_resolution"|"plugin_request"|"plugin_failure"|"full_speed_fps"|"auto_adjust_fps"|"client_record_status"|"capture_displays"|"refresh_video_display"|"toggle_virtual_display"|"toggle_privacy_mode"|"supported_encoding"|"selected_sid"|"change_display_resolution"|"message_query"|"follow_current_display"|"request_cursor_data"|undefined} union
         * @memberof hbb.Misc
         * @instance
         */
        Object.defineProperty(Misc.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["chat_message", "switch_display", "permission_info", "option", "audio_format", "close_reason", "refresh_video", "video_received", "back_notification", "restart_remote_device", "uac", "foreground_window_elevated", "stop_service", "elevation_request", "elevation_response", "portable_service_running", "switch_sides_request", "switch_back", "change_resolution", "plugin_request", "plugin_failure", "full_speed_fps", "auto_adjust_fps", "client_record_status", "capture_displays", "refresh_video_display", "toggle_virtual_display", "toggle_privacy_mode", "supported_encoding", "selected_sid", "change_display_resolution", "message_query", "follow_current_display", "request_cursor_data"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified Misc message. Does not implicitly {@link hbb.Misc.verify|verify} messages.
         * @function encode
         * @memberof hbb.Misc
         * @static
         * @param {hbb.IMisc} message Misc message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Misc.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.chat_message != null && Object.hasOwnProperty.call(message, "chat_message"))
                $root.hbb.ChatMessage.encode(message.chat_message, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
            if (message.switch_display != null && Object.hasOwnProperty.call(message, "switch_display"))
                $root.hbb.SwitchDisplay.encode(message.switch_display, writer.uint32(/* id 5, wireType 2 =*/42).fork(), q + 1).ldelim();
            if (message.permission_info != null && Object.hasOwnProperty.call(message, "permission_info"))
                $root.hbb.PermissionInfo.encode(message.permission_info, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
            if (message.option != null && Object.hasOwnProperty.call(message, "option"))
                $root.hbb.OptionMessage.encode(message.option, writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
            if (message.audio_format != null && Object.hasOwnProperty.call(message, "audio_format"))
                $root.hbb.AudioFormat.encode(message.audio_format, writer.uint32(/* id 8, wireType 2 =*/66).fork(), q + 1).ldelim();
            if (message.close_reason != null && Object.hasOwnProperty.call(message, "close_reason"))
                writer.uint32(/* id 9, wireType 2 =*/74).string(message.close_reason);
            if (message.refresh_video != null && Object.hasOwnProperty.call(message, "refresh_video"))
                writer.uint32(/* id 10, wireType 0 =*/80).bool(message.refresh_video);
            if (message.video_received != null && Object.hasOwnProperty.call(message, "video_received"))
                writer.uint32(/* id 12, wireType 0 =*/96).bool(message.video_received);
            if (message.back_notification != null && Object.hasOwnProperty.call(message, "back_notification"))
                $root.hbb.BackNotification.encode(message.back_notification, writer.uint32(/* id 13, wireType 2 =*/106).fork(), q + 1).ldelim();
            if (message.restart_remote_device != null && Object.hasOwnProperty.call(message, "restart_remote_device"))
                writer.uint32(/* id 14, wireType 0 =*/112).bool(message.restart_remote_device);
            if (message.uac != null && Object.hasOwnProperty.call(message, "uac"))
                writer.uint32(/* id 15, wireType 0 =*/120).bool(message.uac);
            if (message.foreground_window_elevated != null && Object.hasOwnProperty.call(message, "foreground_window_elevated"))
                writer.uint32(/* id 16, wireType 0 =*/128).bool(message.foreground_window_elevated);
            if (message.stop_service != null && Object.hasOwnProperty.call(message, "stop_service"))
                writer.uint32(/* id 17, wireType 0 =*/136).bool(message.stop_service);
            if (message.elevation_request != null && Object.hasOwnProperty.call(message, "elevation_request"))
                $root.hbb.ElevationRequest.encode(message.elevation_request, writer.uint32(/* id 18, wireType 2 =*/146).fork(), q + 1).ldelim();
            if (message.elevation_response != null && Object.hasOwnProperty.call(message, "elevation_response"))
                writer.uint32(/* id 19, wireType 2 =*/154).string(message.elevation_response);
            if (message.portable_service_running != null && Object.hasOwnProperty.call(message, "portable_service_running"))
                writer.uint32(/* id 20, wireType 0 =*/160).bool(message.portable_service_running);
            if (message.switch_sides_request != null && Object.hasOwnProperty.call(message, "switch_sides_request"))
                $root.hbb.SwitchSidesRequest.encode(message.switch_sides_request, writer.uint32(/* id 21, wireType 2 =*/170).fork(), q + 1).ldelim();
            if (message.switch_back != null && Object.hasOwnProperty.call(message, "switch_back"))
                $root.hbb.SwitchBack.encode(message.switch_back, writer.uint32(/* id 22, wireType 2 =*/178).fork(), q + 1).ldelim();
            if (message.change_resolution != null && Object.hasOwnProperty.call(message, "change_resolution"))
                $root.hbb.Resolution.encode(message.change_resolution, writer.uint32(/* id 24, wireType 2 =*/194).fork(), q + 1).ldelim();
            if (message.plugin_request != null && Object.hasOwnProperty.call(message, "plugin_request"))
                $root.hbb.PluginRequest.encode(message.plugin_request, writer.uint32(/* id 25, wireType 2 =*/202).fork(), q + 1).ldelim();
            if (message.plugin_failure != null && Object.hasOwnProperty.call(message, "plugin_failure"))
                $root.hbb.PluginFailure.encode(message.plugin_failure, writer.uint32(/* id 26, wireType 2 =*/210).fork(), q + 1).ldelim();
            if (message.full_speed_fps != null && Object.hasOwnProperty.call(message, "full_speed_fps"))
                writer.uint32(/* id 27, wireType 0 =*/216).uint32(message.full_speed_fps);
            if (message.auto_adjust_fps != null && Object.hasOwnProperty.call(message, "auto_adjust_fps"))
                writer.uint32(/* id 28, wireType 0 =*/224).uint32(message.auto_adjust_fps);
            if (message.client_record_status != null && Object.hasOwnProperty.call(message, "client_record_status"))
                writer.uint32(/* id 29, wireType 0 =*/232).bool(message.client_record_status);
            if (message.capture_displays != null && Object.hasOwnProperty.call(message, "capture_displays"))
                $root.hbb.CaptureDisplays.encode(message.capture_displays, writer.uint32(/* id 30, wireType 2 =*/242).fork(), q + 1).ldelim();
            if (message.refresh_video_display != null && Object.hasOwnProperty.call(message, "refresh_video_display"))
                writer.uint32(/* id 31, wireType 0 =*/248).int32(message.refresh_video_display);
            if (message.toggle_virtual_display != null && Object.hasOwnProperty.call(message, "toggle_virtual_display"))
                $root.hbb.ToggleVirtualDisplay.encode(message.toggle_virtual_display, writer.uint32(/* id 32, wireType 2 =*/258).fork(), q + 1).ldelim();
            if (message.toggle_privacy_mode != null && Object.hasOwnProperty.call(message, "toggle_privacy_mode"))
                $root.hbb.TogglePrivacyMode.encode(message.toggle_privacy_mode, writer.uint32(/* id 33, wireType 2 =*/266).fork(), q + 1).ldelim();
            if (message.supported_encoding != null && Object.hasOwnProperty.call(message, "supported_encoding"))
                $root.hbb.SupportedEncoding.encode(message.supported_encoding, writer.uint32(/* id 34, wireType 2 =*/274).fork(), q + 1).ldelim();
            if (message.selected_sid != null && Object.hasOwnProperty.call(message, "selected_sid"))
                writer.uint32(/* id 35, wireType 0 =*/280).uint32(message.selected_sid);
            if (message.change_display_resolution != null && Object.hasOwnProperty.call(message, "change_display_resolution"))
                $root.hbb.DisplayResolution.encode(message.change_display_resolution, writer.uint32(/* id 36, wireType 2 =*/290).fork(), q + 1).ldelim();
            if (message.message_query != null && Object.hasOwnProperty.call(message, "message_query"))
                $root.hbb.MessageQuery.encode(message.message_query, writer.uint32(/* id 37, wireType 2 =*/298).fork(), q + 1).ldelim();
            if (message.follow_current_display != null && Object.hasOwnProperty.call(message, "follow_current_display"))
                writer.uint32(/* id 38, wireType 0 =*/304).int32(message.follow_current_display);
            if (message.request_cursor_data != null && Object.hasOwnProperty.call(message, "request_cursor_data"))
                writer.uint32(/* id 39, wireType 0 =*/312).uint64(message.request_cursor_data);
            return writer;
        };

        /**
         * Decodes a Misc message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.Misc
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.Misc} Misc
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Misc.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.Misc();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 4: {
                        message.chat_message = $root.hbb.ChatMessage.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 5: {
                        message.switch_display = $root.hbb.SwitchDisplay.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 6: {
                        message.permission_info = $root.hbb.PermissionInfo.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 7: {
                        message.option = $root.hbb.OptionMessage.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 8: {
                        message.audio_format = $root.hbb.AudioFormat.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 9: {
                        message.close_reason = reader.string();
                        break;
                    }
                case 10: {
                        message.refresh_video = reader.bool();
                        break;
                    }
                case 12: {
                        message.video_received = reader.bool();
                        break;
                    }
                case 13: {
                        message.back_notification = $root.hbb.BackNotification.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 14: {
                        message.restart_remote_device = reader.bool();
                        break;
                    }
                case 15: {
                        message.uac = reader.bool();
                        break;
                    }
                case 16: {
                        message.foreground_window_elevated = reader.bool();
                        break;
                    }
                case 17: {
                        message.stop_service = reader.bool();
                        break;
                    }
                case 18: {
                        message.elevation_request = $root.hbb.ElevationRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 19: {
                        message.elevation_response = reader.string();
                        break;
                    }
                case 20: {
                        message.portable_service_running = reader.bool();
                        break;
                    }
                case 21: {
                        message.switch_sides_request = $root.hbb.SwitchSidesRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 22: {
                        message.switch_back = $root.hbb.SwitchBack.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 24: {
                        message.change_resolution = $root.hbb.Resolution.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 25: {
                        message.plugin_request = $root.hbb.PluginRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 26: {
                        message.plugin_failure = $root.hbb.PluginFailure.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 27: {
                        message.full_speed_fps = reader.uint32();
                        break;
                    }
                case 28: {
                        message.auto_adjust_fps = reader.uint32();
                        break;
                    }
                case 29: {
                        message.client_record_status = reader.bool();
                        break;
                    }
                case 30: {
                        message.capture_displays = $root.hbb.CaptureDisplays.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 31: {
                        message.refresh_video_display = reader.int32();
                        break;
                    }
                case 32: {
                        message.toggle_virtual_display = $root.hbb.ToggleVirtualDisplay.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 33: {
                        message.toggle_privacy_mode = $root.hbb.TogglePrivacyMode.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 34: {
                        message.supported_encoding = $root.hbb.SupportedEncoding.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 35: {
                        message.selected_sid = reader.uint32();
                        break;
                    }
                case 36: {
                        message.change_display_resolution = $root.hbb.DisplayResolution.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 37: {
                        message.message_query = $root.hbb.MessageQuery.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 38: {
                        message.follow_current_display = reader.int32();
                        break;
                    }
                case 39: {
                        message.request_cursor_data = reader.uint64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for Misc
         * @function getTypeUrl
         * @memberof hbb.Misc
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Misc.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.Misc";
        };

        return Misc;
    })();

    hbb.VoiceCallRequest = (function() {

        /**
         * Properties of a VoiceCallRequest.
         * @memberof hbb
         * @interface IVoiceCallRequest
         * @property {number|null} [req_timestamp] VoiceCallRequest req_timestamp
         * @property {boolean|null} [is_connect] VoiceCallRequest is_connect
         */

        /**
         * Constructs a new VoiceCallRequest.
         * @memberof hbb
         * @classdesc Represents a VoiceCallRequest.
         * @implements IVoiceCallRequest
         * @constructor
         * @param {hbb.IVoiceCallRequest=} [properties] Properties to set
         */
        function VoiceCallRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * VoiceCallRequest req_timestamp.
         * @member {number} req_timestamp
         * @memberof hbb.VoiceCallRequest
         * @instance
         */
        VoiceCallRequest.prototype.req_timestamp = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * VoiceCallRequest is_connect.
         * @member {boolean} is_connect
         * @memberof hbb.VoiceCallRequest
         * @instance
         */
        VoiceCallRequest.prototype.is_connect = false;

        /**
         * Encodes the specified VoiceCallRequest message. Does not implicitly {@link hbb.VoiceCallRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.VoiceCallRequest
         * @static
         * @param {hbb.IVoiceCallRequest} message VoiceCallRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        VoiceCallRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.req_timestamp != null && Object.hasOwnProperty.call(message, "req_timestamp"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.req_timestamp);
            if (message.is_connect != null && Object.hasOwnProperty.call(message, "is_connect"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.is_connect);
            return writer;
        };

        /**
         * Decodes a VoiceCallRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.VoiceCallRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.VoiceCallRequest} VoiceCallRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        VoiceCallRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.VoiceCallRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.req_timestamp = reader.int64();
                        break;
                    }
                case 2: {
                        message.is_connect = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for VoiceCallRequest
         * @function getTypeUrl
         * @memberof hbb.VoiceCallRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        VoiceCallRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.VoiceCallRequest";
        };

        return VoiceCallRequest;
    })();

    hbb.VoiceCallResponse = (function() {

        /**
         * Properties of a VoiceCallResponse.
         * @memberof hbb
         * @interface IVoiceCallResponse
         * @property {boolean|null} [accepted] VoiceCallResponse accepted
         * @property {number|null} [req_timestamp] VoiceCallResponse req_timestamp
         * @property {number|null} [ack_timestamp] VoiceCallResponse ack_timestamp
         */

        /**
         * Constructs a new VoiceCallResponse.
         * @memberof hbb
         * @classdesc Represents a VoiceCallResponse.
         * @implements IVoiceCallResponse
         * @constructor
         * @param {hbb.IVoiceCallResponse=} [properties] Properties to set
         */
        function VoiceCallResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * VoiceCallResponse accepted.
         * @member {boolean} accepted
         * @memberof hbb.VoiceCallResponse
         * @instance
         */
        VoiceCallResponse.prototype.accepted = false;

        /**
         * VoiceCallResponse req_timestamp.
         * @member {number} req_timestamp
         * @memberof hbb.VoiceCallResponse
         * @instance
         */
        VoiceCallResponse.prototype.req_timestamp = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * VoiceCallResponse ack_timestamp.
         * @member {number} ack_timestamp
         * @memberof hbb.VoiceCallResponse
         * @instance
         */
        VoiceCallResponse.prototype.ack_timestamp = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Encodes the specified VoiceCallResponse message. Does not implicitly {@link hbb.VoiceCallResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.VoiceCallResponse
         * @static
         * @param {hbb.IVoiceCallResponse} message VoiceCallResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        VoiceCallResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.accepted != null && Object.hasOwnProperty.call(message, "accepted"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.accepted);
            if (message.req_timestamp != null && Object.hasOwnProperty.call(message, "req_timestamp"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.req_timestamp);
            if (message.ack_timestamp != null && Object.hasOwnProperty.call(message, "ack_timestamp"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.ack_timestamp);
            return writer;
        };

        /**
         * Decodes a VoiceCallResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.VoiceCallResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.VoiceCallResponse} VoiceCallResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        VoiceCallResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.VoiceCallResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.accepted = reader.bool();
                        break;
                    }
                case 2: {
                        message.req_timestamp = reader.int64();
                        break;
                    }
                case 3: {
                        message.ack_timestamp = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for VoiceCallResponse
         * @function getTypeUrl
         * @memberof hbb.VoiceCallResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        VoiceCallResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.VoiceCallResponse";
        };

        return VoiceCallResponse;
    })();

    hbb.ScreenshotRequest = (function() {

        /**
         * Properties of a ScreenshotRequest.
         * @memberof hbb
         * @interface IScreenshotRequest
         * @property {number|null} [display] ScreenshotRequest display
         * @property {string|null} [sid] ScreenshotRequest sid
         */

        /**
         * Constructs a new ScreenshotRequest.
         * @memberof hbb
         * @classdesc Represents a ScreenshotRequest.
         * @implements IScreenshotRequest
         * @constructor
         * @param {hbb.IScreenshotRequest=} [properties] Properties to set
         */
        function ScreenshotRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ScreenshotRequest display.
         * @member {number} display
         * @memberof hbb.ScreenshotRequest
         * @instance
         */
        ScreenshotRequest.prototype.display = 0;

        /**
         * ScreenshotRequest sid.
         * @member {string} sid
         * @memberof hbb.ScreenshotRequest
         * @instance
         */
        ScreenshotRequest.prototype.sid = "";

        /**
         * Encodes the specified ScreenshotRequest message. Does not implicitly {@link hbb.ScreenshotRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.ScreenshotRequest
         * @static
         * @param {hbb.IScreenshotRequest} message ScreenshotRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ScreenshotRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.display != null && Object.hasOwnProperty.call(message, "display"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.display);
            if (message.sid != null && Object.hasOwnProperty.call(message, "sid"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.sid);
            return writer;
        };

        /**
         * Decodes a ScreenshotRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ScreenshotRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ScreenshotRequest} ScreenshotRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ScreenshotRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ScreenshotRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.display = reader.int32();
                        break;
                    }
                case 2: {
                        message.sid = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ScreenshotRequest
         * @function getTypeUrl
         * @memberof hbb.ScreenshotRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ScreenshotRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ScreenshotRequest";
        };

        return ScreenshotRequest;
    })();

    hbb.ScreenshotResponse = (function() {

        /**
         * Properties of a ScreenshotResponse.
         * @memberof hbb
         * @interface IScreenshotResponse
         * @property {string|null} [sid] ScreenshotResponse sid
         * @property {string|null} [msg] ScreenshotResponse msg
         * @property {Uint8Array|null} [data] ScreenshotResponse data
         */

        /**
         * Constructs a new ScreenshotResponse.
         * @memberof hbb
         * @classdesc Represents a ScreenshotResponse.
         * @implements IScreenshotResponse
         * @constructor
         * @param {hbb.IScreenshotResponse=} [properties] Properties to set
         */
        function ScreenshotResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ScreenshotResponse sid.
         * @member {string} sid
         * @memberof hbb.ScreenshotResponse
         * @instance
         */
        ScreenshotResponse.prototype.sid = "";

        /**
         * ScreenshotResponse msg.
         * @member {string} msg
         * @memberof hbb.ScreenshotResponse
         * @instance
         */
        ScreenshotResponse.prototype.msg = "";

        /**
         * ScreenshotResponse data.
         * @member {Uint8Array} data
         * @memberof hbb.ScreenshotResponse
         * @instance
         */
        ScreenshotResponse.prototype.data = $util.newBuffer([]);

        /**
         * Encodes the specified ScreenshotResponse message. Does not implicitly {@link hbb.ScreenshotResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.ScreenshotResponse
         * @static
         * @param {hbb.IScreenshotResponse} message ScreenshotResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ScreenshotResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.sid != null && Object.hasOwnProperty.call(message, "sid"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.sid);
            if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.msg);
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.data);
            return writer;
        };

        /**
         * Decodes a ScreenshotResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ScreenshotResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ScreenshotResponse} ScreenshotResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ScreenshotResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ScreenshotResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.sid = reader.string();
                        break;
                    }
                case 2: {
                        message.msg = reader.string();
                        break;
                    }
                case 3: {
                        message.data = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ScreenshotResponse
         * @function getTypeUrl
         * @memberof hbb.ScreenshotResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ScreenshotResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ScreenshotResponse";
        };

        return ScreenshotResponse;
    })();

    hbb.OpenTerminal = (function() {

        /**
         * Properties of an OpenTerminal.
         * @memberof hbb
         * @interface IOpenTerminal
         * @property {number|null} [terminal_id] OpenTerminal terminal_id
         * @property {number|null} [rows] OpenTerminal rows
         * @property {number|null} [cols] OpenTerminal cols
         */

        /**
         * Constructs a new OpenTerminal.
         * @memberof hbb
         * @classdesc Represents an OpenTerminal.
         * @implements IOpenTerminal
         * @constructor
         * @param {hbb.IOpenTerminal=} [properties] Properties to set
         */
        function OpenTerminal(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * OpenTerminal terminal_id.
         * @member {number} terminal_id
         * @memberof hbb.OpenTerminal
         * @instance
         */
        OpenTerminal.prototype.terminal_id = 0;

        /**
         * OpenTerminal rows.
         * @member {number} rows
         * @memberof hbb.OpenTerminal
         * @instance
         */
        OpenTerminal.prototype.rows = 0;

        /**
         * OpenTerminal cols.
         * @member {number} cols
         * @memberof hbb.OpenTerminal
         * @instance
         */
        OpenTerminal.prototype.cols = 0;

        /**
         * Encodes the specified OpenTerminal message. Does not implicitly {@link hbb.OpenTerminal.verify|verify} messages.
         * @function encode
         * @memberof hbb.OpenTerminal
         * @static
         * @param {hbb.IOpenTerminal} message OpenTerminal message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OpenTerminal.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.terminal_id != null && Object.hasOwnProperty.call(message, "terminal_id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.terminal_id);
            if (message.rows != null && Object.hasOwnProperty.call(message, "rows"))
                writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.rows);
            if (message.cols != null && Object.hasOwnProperty.call(message, "cols"))
                writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.cols);
            return writer;
        };

        /**
         * Decodes an OpenTerminal message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.OpenTerminal
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.OpenTerminal} OpenTerminal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OpenTerminal.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.OpenTerminal();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.terminal_id = reader.int32();
                        break;
                    }
                case 2: {
                        message.rows = reader.uint32();
                        break;
                    }
                case 3: {
                        message.cols = reader.uint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for OpenTerminal
         * @function getTypeUrl
         * @memberof hbb.OpenTerminal
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        OpenTerminal.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.OpenTerminal";
        };

        return OpenTerminal;
    })();

    hbb.ResizeTerminal = (function() {

        /**
         * Properties of a ResizeTerminal.
         * @memberof hbb
         * @interface IResizeTerminal
         * @property {number|null} [terminal_id] ResizeTerminal terminal_id
         * @property {number|null} [rows] ResizeTerminal rows
         * @property {number|null} [cols] ResizeTerminal cols
         */

        /**
         * Constructs a new ResizeTerminal.
         * @memberof hbb
         * @classdesc Represents a ResizeTerminal.
         * @implements IResizeTerminal
         * @constructor
         * @param {hbb.IResizeTerminal=} [properties] Properties to set
         */
        function ResizeTerminal(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ResizeTerminal terminal_id.
         * @member {number} terminal_id
         * @memberof hbb.ResizeTerminal
         * @instance
         */
        ResizeTerminal.prototype.terminal_id = 0;

        /**
         * ResizeTerminal rows.
         * @member {number} rows
         * @memberof hbb.ResizeTerminal
         * @instance
         */
        ResizeTerminal.prototype.rows = 0;

        /**
         * ResizeTerminal cols.
         * @member {number} cols
         * @memberof hbb.ResizeTerminal
         * @instance
         */
        ResizeTerminal.prototype.cols = 0;

        /**
         * Encodes the specified ResizeTerminal message. Does not implicitly {@link hbb.ResizeTerminal.verify|verify} messages.
         * @function encode
         * @memberof hbb.ResizeTerminal
         * @static
         * @param {hbb.IResizeTerminal} message ResizeTerminal message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ResizeTerminal.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.terminal_id != null && Object.hasOwnProperty.call(message, "terminal_id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.terminal_id);
            if (message.rows != null && Object.hasOwnProperty.call(message, "rows"))
                writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.rows);
            if (message.cols != null && Object.hasOwnProperty.call(message, "cols"))
                writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.cols);
            return writer;
        };

        /**
         * Decodes a ResizeTerminal message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ResizeTerminal
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ResizeTerminal} ResizeTerminal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ResizeTerminal.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ResizeTerminal();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.terminal_id = reader.int32();
                        break;
                    }
                case 2: {
                        message.rows = reader.uint32();
                        break;
                    }
                case 3: {
                        message.cols = reader.uint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ResizeTerminal
         * @function getTypeUrl
         * @memberof hbb.ResizeTerminal
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ResizeTerminal.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ResizeTerminal";
        };

        return ResizeTerminal;
    })();

    hbb.TerminalData = (function() {

        /**
         * Properties of a TerminalData.
         * @memberof hbb
         * @interface ITerminalData
         * @property {number|null} [terminal_id] TerminalData terminal_id
         * @property {Uint8Array|null} [data] TerminalData data
         * @property {boolean|null} [compressed] TerminalData compressed
         */

        /**
         * Constructs a new TerminalData.
         * @memberof hbb
         * @classdesc Represents a TerminalData.
         * @implements ITerminalData
         * @constructor
         * @param {hbb.ITerminalData=} [properties] Properties to set
         */
        function TerminalData(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TerminalData terminal_id.
         * @member {number} terminal_id
         * @memberof hbb.TerminalData
         * @instance
         */
        TerminalData.prototype.terminal_id = 0;

        /**
         * TerminalData data.
         * @member {Uint8Array} data
         * @memberof hbb.TerminalData
         * @instance
         */
        TerminalData.prototype.data = $util.newBuffer([]);

        /**
         * TerminalData compressed.
         * @member {boolean} compressed
         * @memberof hbb.TerminalData
         * @instance
         */
        TerminalData.prototype.compressed = false;

        /**
         * Encodes the specified TerminalData message. Does not implicitly {@link hbb.TerminalData.verify|verify} messages.
         * @function encode
         * @memberof hbb.TerminalData
         * @static
         * @param {hbb.ITerminalData} message TerminalData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TerminalData.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.terminal_id != null && Object.hasOwnProperty.call(message, "terminal_id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.terminal_id);
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.data);
            if (message.compressed != null && Object.hasOwnProperty.call(message, "compressed"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.compressed);
            return writer;
        };

        /**
         * Decodes a TerminalData message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TerminalData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TerminalData} TerminalData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TerminalData.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TerminalData();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.terminal_id = reader.int32();
                        break;
                    }
                case 2: {
                        message.data = reader.bytes();
                        break;
                    }
                case 3: {
                        message.compressed = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TerminalData
         * @function getTypeUrl
         * @memberof hbb.TerminalData
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TerminalData.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TerminalData";
        };

        return TerminalData;
    })();

    hbb.CloseTerminal = (function() {

        /**
         * Properties of a CloseTerminal.
         * @memberof hbb
         * @interface ICloseTerminal
         * @property {number|null} [terminal_id] CloseTerminal terminal_id
         */

        /**
         * Constructs a new CloseTerminal.
         * @memberof hbb
         * @classdesc Represents a CloseTerminal.
         * @implements ICloseTerminal
         * @constructor
         * @param {hbb.ICloseTerminal=} [properties] Properties to set
         */
        function CloseTerminal(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CloseTerminal terminal_id.
         * @member {number} terminal_id
         * @memberof hbb.CloseTerminal
         * @instance
         */
        CloseTerminal.prototype.terminal_id = 0;

        /**
         * Encodes the specified CloseTerminal message. Does not implicitly {@link hbb.CloseTerminal.verify|verify} messages.
         * @function encode
         * @memberof hbb.CloseTerminal
         * @static
         * @param {hbb.ICloseTerminal} message CloseTerminal message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CloseTerminal.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.terminal_id != null && Object.hasOwnProperty.call(message, "terminal_id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.terminal_id);
            return writer;
        };

        /**
         * Decodes a CloseTerminal message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.CloseTerminal
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.CloseTerminal} CloseTerminal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CloseTerminal.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.CloseTerminal();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.terminal_id = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for CloseTerminal
         * @function getTypeUrl
         * @memberof hbb.CloseTerminal
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CloseTerminal.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.CloseTerminal";
        };

        return CloseTerminal;
    })();

    hbb.TerminalAction = (function() {

        /**
         * Properties of a TerminalAction.
         * @memberof hbb
         * @interface ITerminalAction
         * @property {hbb.IOpenTerminal|null} [open] TerminalAction open
         * @property {hbb.ITerminalData|null} [data] TerminalAction data
         * @property {hbb.IResizeTerminal|null} [resize] TerminalAction resize
         * @property {hbb.ICloseTerminal|null} [close] TerminalAction close
         */

        /**
         * Constructs a new TerminalAction.
         * @memberof hbb
         * @classdesc Represents a TerminalAction.
         * @implements ITerminalAction
         * @constructor
         * @param {hbb.ITerminalAction=} [properties] Properties to set
         */
        function TerminalAction(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TerminalAction open.
         * @member {hbb.IOpenTerminal|null|undefined} open
         * @memberof hbb.TerminalAction
         * @instance
         */
        TerminalAction.prototype.open = null;

        /**
         * TerminalAction data.
         * @member {hbb.ITerminalData|null|undefined} data
         * @memberof hbb.TerminalAction
         * @instance
         */
        TerminalAction.prototype.data = null;

        /**
         * TerminalAction resize.
         * @member {hbb.IResizeTerminal|null|undefined} resize
         * @memberof hbb.TerminalAction
         * @instance
         */
        TerminalAction.prototype.resize = null;

        /**
         * TerminalAction close.
         * @member {hbb.ICloseTerminal|null|undefined} close
         * @memberof hbb.TerminalAction
         * @instance
         */
        TerminalAction.prototype.close = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * TerminalAction union.
         * @member {"open"|"data"|"resize"|"close"|undefined} union
         * @memberof hbb.TerminalAction
         * @instance
         */
        Object.defineProperty(TerminalAction.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["open", "data", "resize", "close"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified TerminalAction message. Does not implicitly {@link hbb.TerminalAction.verify|verify} messages.
         * @function encode
         * @memberof hbb.TerminalAction
         * @static
         * @param {hbb.ITerminalAction} message TerminalAction message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TerminalAction.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.open != null && Object.hasOwnProperty.call(message, "open"))
                $root.hbb.OpenTerminal.encode(message.open, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                $root.hbb.TerminalData.encode(message.data, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.resize != null && Object.hasOwnProperty.call(message, "resize"))
                $root.hbb.ResizeTerminal.encode(message.resize, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            if (message.close != null && Object.hasOwnProperty.call(message, "close"))
                $root.hbb.CloseTerminal.encode(message.close, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a TerminalAction message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TerminalAction
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TerminalAction} TerminalAction
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TerminalAction.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TerminalAction();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.open = $root.hbb.OpenTerminal.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        message.data = $root.hbb.TerminalData.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.resize = $root.hbb.ResizeTerminal.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        message.close = $root.hbb.CloseTerminal.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TerminalAction
         * @function getTypeUrl
         * @memberof hbb.TerminalAction
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TerminalAction.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TerminalAction";
        };

        return TerminalAction;
    })();

    hbb.TerminalOpened = (function() {

        /**
         * Properties of a TerminalOpened.
         * @memberof hbb
         * @interface ITerminalOpened
         * @property {number|null} [terminal_id] TerminalOpened terminal_id
         * @property {boolean|null} [success] TerminalOpened success
         * @property {string|null} [message] TerminalOpened message
         * @property {number|null} [pid] TerminalOpened pid
         * @property {string|null} [service_id] TerminalOpened service_id
         * @property {Array.<number>|null} [persistent_sessions] TerminalOpened persistent_sessions
         * @property {boolean|null} [replay_terminal_output] TerminalOpened replay_terminal_output
         */

        /**
         * Constructs a new TerminalOpened.
         * @memberof hbb
         * @classdesc Represents a TerminalOpened.
         * @implements ITerminalOpened
         * @constructor
         * @param {hbb.ITerminalOpened=} [properties] Properties to set
         */
        function TerminalOpened(properties) {
            this.persistent_sessions = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TerminalOpened terminal_id.
         * @member {number} terminal_id
         * @memberof hbb.TerminalOpened
         * @instance
         */
        TerminalOpened.prototype.terminal_id = 0;

        /**
         * TerminalOpened success.
         * @member {boolean} success
         * @memberof hbb.TerminalOpened
         * @instance
         */
        TerminalOpened.prototype.success = false;

        /**
         * TerminalOpened message.
         * @member {string} message
         * @memberof hbb.TerminalOpened
         * @instance
         */
        TerminalOpened.prototype.message = "";

        /**
         * TerminalOpened pid.
         * @member {number} pid
         * @memberof hbb.TerminalOpened
         * @instance
         */
        TerminalOpened.prototype.pid = 0;

        /**
         * TerminalOpened service_id.
         * @member {string} service_id
         * @memberof hbb.TerminalOpened
         * @instance
         */
        TerminalOpened.prototype.service_id = "";

        /**
         * TerminalOpened persistent_sessions.
         * @member {Array.<number>} persistent_sessions
         * @memberof hbb.TerminalOpened
         * @instance
         */
        TerminalOpened.prototype.persistent_sessions = $util.emptyArray;

        /**
         * TerminalOpened replay_terminal_output.
         * @member {boolean} replay_terminal_output
         * @memberof hbb.TerminalOpened
         * @instance
         */
        TerminalOpened.prototype.replay_terminal_output = false;

        /**
         * Encodes the specified TerminalOpened message. Does not implicitly {@link hbb.TerminalOpened.verify|verify} messages.
         * @function encode
         * @memberof hbb.TerminalOpened
         * @static
         * @param {hbb.ITerminalOpened} message TerminalOpened message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TerminalOpened.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.terminal_id != null && Object.hasOwnProperty.call(message, "terminal_id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.terminal_id);
            if (message.success != null && Object.hasOwnProperty.call(message, "success"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.success);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.message);
            if (message.pid != null && Object.hasOwnProperty.call(message, "pid"))
                writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.pid);
            if (message.service_id != null && Object.hasOwnProperty.call(message, "service_id"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.service_id);
            if (message.persistent_sessions != null && message.persistent_sessions.length) {
                writer.uint32(/* id 6, wireType 2 =*/50).fork();
                for (let i = 0; i < message.persistent_sessions.length; ++i)
                    writer.int32(message.persistent_sessions[i]);
                writer.ldelim();
            }
            if (message.replay_terminal_output != null && Object.hasOwnProperty.call(message, "replay_terminal_output"))
                writer.uint32(/* id 7, wireType 0 =*/56).bool(message.replay_terminal_output);
            return writer;
        };

        /**
         * Decodes a TerminalOpened message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TerminalOpened
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TerminalOpened} TerminalOpened
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TerminalOpened.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TerminalOpened();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.terminal_id = reader.int32();
                        break;
                    }
                case 2: {
                        message.success = reader.bool();
                        break;
                    }
                case 3: {
                        message.message = reader.string();
                        break;
                    }
                case 4: {
                        message.pid = reader.uint32();
                        break;
                    }
                case 5: {
                        message.service_id = reader.string();
                        break;
                    }
                case 6: {
                        if (!(message.persistent_sessions && message.persistent_sessions.length))
                            message.persistent_sessions = [];
                        if ((tag & 7) === 2) {
                            let end2 = reader.uint32() + reader.pos;
                            if (end2 > reader.len)
                                throw RangeError("index out of range");
                            reader.len = end2;
                            while (reader.pos < end2)
                                message.persistent_sessions.push(reader.int32());
                            if (reader.pos !== end2)
                                throw RangeError("index out of range");
                            reader.len = end;
                        } else
                            message.persistent_sessions.push(reader.int32());
                        break;
                    }
                case 7: {
                        message.replay_terminal_output = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TerminalOpened
         * @function getTypeUrl
         * @memberof hbb.TerminalOpened
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TerminalOpened.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TerminalOpened";
        };

        return TerminalOpened;
    })();

    hbb.TerminalClosed = (function() {

        /**
         * Properties of a TerminalClosed.
         * @memberof hbb
         * @interface ITerminalClosed
         * @property {number|null} [terminal_id] TerminalClosed terminal_id
         * @property {number|null} [exit_code] TerminalClosed exit_code
         */

        /**
         * Constructs a new TerminalClosed.
         * @memberof hbb
         * @classdesc Represents a TerminalClosed.
         * @implements ITerminalClosed
         * @constructor
         * @param {hbb.ITerminalClosed=} [properties] Properties to set
         */
        function TerminalClosed(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TerminalClosed terminal_id.
         * @member {number} terminal_id
         * @memberof hbb.TerminalClosed
         * @instance
         */
        TerminalClosed.prototype.terminal_id = 0;

        /**
         * TerminalClosed exit_code.
         * @member {number} exit_code
         * @memberof hbb.TerminalClosed
         * @instance
         */
        TerminalClosed.prototype.exit_code = 0;

        /**
         * Encodes the specified TerminalClosed message. Does not implicitly {@link hbb.TerminalClosed.verify|verify} messages.
         * @function encode
         * @memberof hbb.TerminalClosed
         * @static
         * @param {hbb.ITerminalClosed} message TerminalClosed message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TerminalClosed.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.terminal_id != null && Object.hasOwnProperty.call(message, "terminal_id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.terminal_id);
            if (message.exit_code != null && Object.hasOwnProperty.call(message, "exit_code"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.exit_code);
            return writer;
        };

        /**
         * Decodes a TerminalClosed message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TerminalClosed
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TerminalClosed} TerminalClosed
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TerminalClosed.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TerminalClosed();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.terminal_id = reader.int32();
                        break;
                    }
                case 2: {
                        message.exit_code = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TerminalClosed
         * @function getTypeUrl
         * @memberof hbb.TerminalClosed
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TerminalClosed.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TerminalClosed";
        };

        return TerminalClosed;
    })();

    hbb.TerminalError = (function() {

        /**
         * Properties of a TerminalError.
         * @memberof hbb
         * @interface ITerminalError
         * @property {number|null} [terminal_id] TerminalError terminal_id
         * @property {string|null} [message] TerminalError message
         */

        /**
         * Constructs a new TerminalError.
         * @memberof hbb
         * @classdesc Represents a TerminalError.
         * @implements ITerminalError
         * @constructor
         * @param {hbb.ITerminalError=} [properties] Properties to set
         */
        function TerminalError(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TerminalError terminal_id.
         * @member {number} terminal_id
         * @memberof hbb.TerminalError
         * @instance
         */
        TerminalError.prototype.terminal_id = 0;

        /**
         * TerminalError message.
         * @member {string} message
         * @memberof hbb.TerminalError
         * @instance
         */
        TerminalError.prototype.message = "";

        /**
         * Encodes the specified TerminalError message. Does not implicitly {@link hbb.TerminalError.verify|verify} messages.
         * @function encode
         * @memberof hbb.TerminalError
         * @static
         * @param {hbb.ITerminalError} message TerminalError message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TerminalError.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.terminal_id != null && Object.hasOwnProperty.call(message, "terminal_id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.terminal_id);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
            return writer;
        };

        /**
         * Decodes a TerminalError message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TerminalError
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TerminalError} TerminalError
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TerminalError.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TerminalError();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.terminal_id = reader.int32();
                        break;
                    }
                case 2: {
                        message.message = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TerminalError
         * @function getTypeUrl
         * @memberof hbb.TerminalError
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TerminalError.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TerminalError";
        };

        return TerminalError;
    })();

    hbb.TerminalResponse = (function() {

        /**
         * Properties of a TerminalResponse.
         * @memberof hbb
         * @interface ITerminalResponse
         * @property {hbb.ITerminalOpened|null} [opened] TerminalResponse opened
         * @property {hbb.ITerminalData|null} [data] TerminalResponse data
         * @property {hbb.ITerminalClosed|null} [closed] TerminalResponse closed
         * @property {hbb.ITerminalError|null} [error] TerminalResponse error
         */

        /**
         * Constructs a new TerminalResponse.
         * @memberof hbb
         * @classdesc Represents a TerminalResponse.
         * @implements ITerminalResponse
         * @constructor
         * @param {hbb.ITerminalResponse=} [properties] Properties to set
         */
        function TerminalResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TerminalResponse opened.
         * @member {hbb.ITerminalOpened|null|undefined} opened
         * @memberof hbb.TerminalResponse
         * @instance
         */
        TerminalResponse.prototype.opened = null;

        /**
         * TerminalResponse data.
         * @member {hbb.ITerminalData|null|undefined} data
         * @memberof hbb.TerminalResponse
         * @instance
         */
        TerminalResponse.prototype.data = null;

        /**
         * TerminalResponse closed.
         * @member {hbb.ITerminalClosed|null|undefined} closed
         * @memberof hbb.TerminalResponse
         * @instance
         */
        TerminalResponse.prototype.closed = null;

        /**
         * TerminalResponse error.
         * @member {hbb.ITerminalError|null|undefined} error
         * @memberof hbb.TerminalResponse
         * @instance
         */
        TerminalResponse.prototype.error = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * TerminalResponse union.
         * @member {"opened"|"data"|"closed"|"error"|undefined} union
         * @memberof hbb.TerminalResponse
         * @instance
         */
        Object.defineProperty(TerminalResponse.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["opened", "data", "closed", "error"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified TerminalResponse message. Does not implicitly {@link hbb.TerminalResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.TerminalResponse
         * @static
         * @param {hbb.ITerminalResponse} message TerminalResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TerminalResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.opened != null && Object.hasOwnProperty.call(message, "opened"))
                $root.hbb.TerminalOpened.encode(message.opened, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                $root.hbb.TerminalData.encode(message.data, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.closed != null && Object.hasOwnProperty.call(message, "closed"))
                $root.hbb.TerminalClosed.encode(message.closed, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            if (message.error != null && Object.hasOwnProperty.call(message, "error"))
                $root.hbb.TerminalError.encode(message.error, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a TerminalResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TerminalResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TerminalResponse} TerminalResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TerminalResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TerminalResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.opened = $root.hbb.TerminalOpened.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        message.data = $root.hbb.TerminalData.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.closed = $root.hbb.TerminalClosed.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        message.error = $root.hbb.TerminalError.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TerminalResponse
         * @function getTypeUrl
         * @memberof hbb.TerminalResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TerminalResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TerminalResponse";
        };

        return TerminalResponse;
    })();

    hbb.PortForwardOpen = (function() {

        /**
         * Properties of a PortForwardOpen.
         * @memberof hbb
         * @interface IPortForwardOpen
         * @property {number|null} [channel_id] PortForwardOpen channel_id
         * @property {string|null} [host] PortForwardOpen host
         * @property {number|null} [port] PortForwardOpen port
         * @property {number|null} [window] PortForwardOpen window
         */

        /**
         * Constructs a new PortForwardOpen.
         * @memberof hbb
         * @classdesc Represents a PortForwardOpen.
         * @implements IPortForwardOpen
         * @constructor
         * @param {hbb.IPortForwardOpen=} [properties] Properties to set
         */
        function PortForwardOpen(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PortForwardOpen channel_id.
         * @member {number} channel_id
         * @memberof hbb.PortForwardOpen
         * @instance
         */
        PortForwardOpen.prototype.channel_id = 0;

        /**
         * PortForwardOpen host.
         * @member {string} host
         * @memberof hbb.PortForwardOpen
         * @instance
         */
        PortForwardOpen.prototype.host = "";

        /**
         * PortForwardOpen port.
         * @member {number} port
         * @memberof hbb.PortForwardOpen
         * @instance
         */
        PortForwardOpen.prototype.port = 0;

        /**
         * PortForwardOpen window.
         * @member {number} window
         * @memberof hbb.PortForwardOpen
         * @instance
         */
        PortForwardOpen.prototype.window = 0;

        /**
         * Encodes the specified PortForwardOpen message. Does not implicitly {@link hbb.PortForwardOpen.verify|verify} messages.
         * @function encode
         * @memberof hbb.PortForwardOpen
         * @static
         * @param {hbb.IPortForwardOpen} message PortForwardOpen message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PortForwardOpen.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.channel_id != null && Object.hasOwnProperty.call(message, "channel_id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.channel_id);
            if (message.host != null && Object.hasOwnProperty.call(message, "host"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.host);
            if (message.port != null && Object.hasOwnProperty.call(message, "port"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.port);
            if (message.window != null && Object.hasOwnProperty.call(message, "window"))
                writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.window);
            return writer;
        };

        /**
         * Decodes a PortForwardOpen message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PortForwardOpen
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PortForwardOpen} PortForwardOpen
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PortForwardOpen.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PortForwardOpen();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.channel_id = reader.int32();
                        break;
                    }
                case 2: {
                        message.host = reader.string();
                        break;
                    }
                case 3: {
                        message.port = reader.int32();
                        break;
                    }
                case 4: {
                        message.window = reader.uint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PortForwardOpen
         * @function getTypeUrl
         * @memberof hbb.PortForwardOpen
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PortForwardOpen.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PortForwardOpen";
        };

        return PortForwardOpen;
    })();

    hbb.PortForwardOpened = (function() {

        /**
         * Properties of a PortForwardOpened.
         * @memberof hbb
         * @interface IPortForwardOpened
         * @property {number|null} [channel_id] PortForwardOpened channel_id
         * @property {boolean|null} [success] PortForwardOpened success
         * @property {string|null} [message] PortForwardOpened message
         * @property {number|null} [window] PortForwardOpened window
         */

        /**
         * Constructs a new PortForwardOpened.
         * @memberof hbb
         * @classdesc Represents a PortForwardOpened.
         * @implements IPortForwardOpened
         * @constructor
         * @param {hbb.IPortForwardOpened=} [properties] Properties to set
         */
        function PortForwardOpened(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PortForwardOpened channel_id.
         * @member {number} channel_id
         * @memberof hbb.PortForwardOpened
         * @instance
         */
        PortForwardOpened.prototype.channel_id = 0;

        /**
         * PortForwardOpened success.
         * @member {boolean} success
         * @memberof hbb.PortForwardOpened
         * @instance
         */
        PortForwardOpened.prototype.success = false;

        /**
         * PortForwardOpened message.
         * @member {string} message
         * @memberof hbb.PortForwardOpened
         * @instance
         */
        PortForwardOpened.prototype.message = "";

        /**
         * PortForwardOpened window.
         * @member {number} window
         * @memberof hbb.PortForwardOpened
         * @instance
         */
        PortForwardOpened.prototype.window = 0;

        /**
         * Encodes the specified PortForwardOpened message. Does not implicitly {@link hbb.PortForwardOpened.verify|verify} messages.
         * @function encode
         * @memberof hbb.PortForwardOpened
         * @static
         * @param {hbb.IPortForwardOpened} message PortForwardOpened message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PortForwardOpened.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.channel_id != null && Object.hasOwnProperty.call(message, "channel_id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.channel_id);
            if (message.success != null && Object.hasOwnProperty.call(message, "success"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.success);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.message);
            if (message.window != null && Object.hasOwnProperty.call(message, "window"))
                writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.window);
            return writer;
        };

        /**
         * Decodes a PortForwardOpened message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PortForwardOpened
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PortForwardOpened} PortForwardOpened
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PortForwardOpened.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PortForwardOpened();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.channel_id = reader.int32();
                        break;
                    }
                case 2: {
                        message.success = reader.bool();
                        break;
                    }
                case 3: {
                        message.message = reader.string();
                        break;
                    }
                case 4: {
                        message.window = reader.uint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PortForwardOpened
         * @function getTypeUrl
         * @memberof hbb.PortForwardOpened
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PortForwardOpened.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PortForwardOpened";
        };

        return PortForwardOpened;
    })();

    hbb.PortForwardData = (function() {

        /**
         * Properties of a PortForwardData.
         * @memberof hbb
         * @interface IPortForwardData
         * @property {number|null} [channel_id] PortForwardData channel_id
         * @property {Uint8Array|null} [data] PortForwardData data
         */

        /**
         * Constructs a new PortForwardData.
         * @memberof hbb
         * @classdesc Represents a PortForwardData.
         * @implements IPortForwardData
         * @constructor
         * @param {hbb.IPortForwardData=} [properties] Properties to set
         */
        function PortForwardData(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PortForwardData channel_id.
         * @member {number} channel_id
         * @memberof hbb.PortForwardData
         * @instance
         */
        PortForwardData.prototype.channel_id = 0;

        /**
         * PortForwardData data.
         * @member {Uint8Array} data
         * @memberof hbb.PortForwardData
         * @instance
         */
        PortForwardData.prototype.data = $util.newBuffer([]);

        /**
         * Encodes the specified PortForwardData message. Does not implicitly {@link hbb.PortForwardData.verify|verify} messages.
         * @function encode
         * @memberof hbb.PortForwardData
         * @static
         * @param {hbb.IPortForwardData} message PortForwardData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PortForwardData.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.channel_id != null && Object.hasOwnProperty.call(message, "channel_id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.channel_id);
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.data);
            return writer;
        };

        /**
         * Decodes a PortForwardData message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PortForwardData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PortForwardData} PortForwardData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PortForwardData.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PortForwardData();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.channel_id = reader.int32();
                        break;
                    }
                case 2: {
                        message.data = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PortForwardData
         * @function getTypeUrl
         * @memberof hbb.PortForwardData
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PortForwardData.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PortForwardData";
        };

        return PortForwardData;
    })();

    hbb.PortForwardClose = (function() {

        /**
         * Properties of a PortForwardClose.
         * @memberof hbb
         * @interface IPortForwardClose
         * @property {number|null} [channel_id] PortForwardClose channel_id
         */

        /**
         * Constructs a new PortForwardClose.
         * @memberof hbb
         * @classdesc Represents a PortForwardClose.
         * @implements IPortForwardClose
         * @constructor
         * @param {hbb.IPortForwardClose=} [properties] Properties to set
         */
        function PortForwardClose(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PortForwardClose channel_id.
         * @member {number} channel_id
         * @memberof hbb.PortForwardClose
         * @instance
         */
        PortForwardClose.prototype.channel_id = 0;

        /**
         * Encodes the specified PortForwardClose message. Does not implicitly {@link hbb.PortForwardClose.verify|verify} messages.
         * @function encode
         * @memberof hbb.PortForwardClose
         * @static
         * @param {hbb.IPortForwardClose} message PortForwardClose message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PortForwardClose.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.channel_id != null && Object.hasOwnProperty.call(message, "channel_id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.channel_id);
            return writer;
        };

        /**
         * Decodes a PortForwardClose message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PortForwardClose
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PortForwardClose} PortForwardClose
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PortForwardClose.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PortForwardClose();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.channel_id = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PortForwardClose
         * @function getTypeUrl
         * @memberof hbb.PortForwardClose
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PortForwardClose.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PortForwardClose";
        };

        return PortForwardClose;
    })();

    hbb.PortForwardWindowUpdate = (function() {

        /**
         * Properties of a PortForwardWindowUpdate.
         * @memberof hbb
         * @interface IPortForwardWindowUpdate
         * @property {number|null} [channel_id] PortForwardWindowUpdate channel_id
         * @property {number|null} [add] PortForwardWindowUpdate add
         */

        /**
         * Constructs a new PortForwardWindowUpdate.
         * @memberof hbb
         * @classdesc Represents a PortForwardWindowUpdate.
         * @implements IPortForwardWindowUpdate
         * @constructor
         * @param {hbb.IPortForwardWindowUpdate=} [properties] Properties to set
         */
        function PortForwardWindowUpdate(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PortForwardWindowUpdate channel_id.
         * @member {number} channel_id
         * @memberof hbb.PortForwardWindowUpdate
         * @instance
         */
        PortForwardWindowUpdate.prototype.channel_id = 0;

        /**
         * PortForwardWindowUpdate add.
         * @member {number} add
         * @memberof hbb.PortForwardWindowUpdate
         * @instance
         */
        PortForwardWindowUpdate.prototype.add = 0;

        /**
         * Encodes the specified PortForwardWindowUpdate message. Does not implicitly {@link hbb.PortForwardWindowUpdate.verify|verify} messages.
         * @function encode
         * @memberof hbb.PortForwardWindowUpdate
         * @static
         * @param {hbb.IPortForwardWindowUpdate} message PortForwardWindowUpdate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PortForwardWindowUpdate.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.channel_id != null && Object.hasOwnProperty.call(message, "channel_id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.channel_id);
            if (message.add != null && Object.hasOwnProperty.call(message, "add"))
                writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.add);
            return writer;
        };

        /**
         * Decodes a PortForwardWindowUpdate message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PortForwardWindowUpdate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PortForwardWindowUpdate} PortForwardWindowUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PortForwardWindowUpdate.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PortForwardWindowUpdate();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.channel_id = reader.int32();
                        break;
                    }
                case 2: {
                        message.add = reader.uint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PortForwardWindowUpdate
         * @function getTypeUrl
         * @memberof hbb.PortForwardWindowUpdate
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PortForwardWindowUpdate.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PortForwardWindowUpdate";
        };

        return PortForwardWindowUpdate;
    })();

    hbb.PortForwardChannel = (function() {

        /**
         * Properties of a PortForwardChannel.
         * @memberof hbb
         * @interface IPortForwardChannel
         * @property {hbb.IPortForwardOpen|null} [open] PortForwardChannel open
         * @property {hbb.IPortForwardOpened|null} [opened] PortForwardChannel opened
         * @property {hbb.IPortForwardData|null} [data] PortForwardChannel data
         * @property {hbb.IPortForwardClose|null} [close] PortForwardChannel close
         * @property {hbb.IPortForwardWindowUpdate|null} [window_update] PortForwardChannel window_update
         */

        /**
         * Constructs a new PortForwardChannel.
         * @memberof hbb
         * @classdesc Represents a PortForwardChannel.
         * @implements IPortForwardChannel
         * @constructor
         * @param {hbb.IPortForwardChannel=} [properties] Properties to set
         */
        function PortForwardChannel(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PortForwardChannel open.
         * @member {hbb.IPortForwardOpen|null|undefined} open
         * @memberof hbb.PortForwardChannel
         * @instance
         */
        PortForwardChannel.prototype.open = null;

        /**
         * PortForwardChannel opened.
         * @member {hbb.IPortForwardOpened|null|undefined} opened
         * @memberof hbb.PortForwardChannel
         * @instance
         */
        PortForwardChannel.prototype.opened = null;

        /**
         * PortForwardChannel data.
         * @member {hbb.IPortForwardData|null|undefined} data
         * @memberof hbb.PortForwardChannel
         * @instance
         */
        PortForwardChannel.prototype.data = null;

        /**
         * PortForwardChannel close.
         * @member {hbb.IPortForwardClose|null|undefined} close
         * @memberof hbb.PortForwardChannel
         * @instance
         */
        PortForwardChannel.prototype.close = null;

        /**
         * PortForwardChannel window_update.
         * @member {hbb.IPortForwardWindowUpdate|null|undefined} window_update
         * @memberof hbb.PortForwardChannel
         * @instance
         */
        PortForwardChannel.prototype.window_update = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * PortForwardChannel union.
         * @member {"open"|"opened"|"data"|"close"|"window_update"|undefined} union
         * @memberof hbb.PortForwardChannel
         * @instance
         */
        Object.defineProperty(PortForwardChannel.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["open", "opened", "data", "close", "window_update"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified PortForwardChannel message. Does not implicitly {@link hbb.PortForwardChannel.verify|verify} messages.
         * @function encode
         * @memberof hbb.PortForwardChannel
         * @static
         * @param {hbb.IPortForwardChannel} message PortForwardChannel message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PortForwardChannel.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.open != null && Object.hasOwnProperty.call(message, "open"))
                $root.hbb.PortForwardOpen.encode(message.open, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
            if (message.opened != null && Object.hasOwnProperty.call(message, "opened"))
                $root.hbb.PortForwardOpened.encode(message.opened, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                $root.hbb.PortForwardData.encode(message.data, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            if (message.close != null && Object.hasOwnProperty.call(message, "close"))
                $root.hbb.PortForwardClose.encode(message.close, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
            if (message.window_update != null && Object.hasOwnProperty.call(message, "window_update"))
                $root.hbb.PortForwardWindowUpdate.encode(message.window_update, writer.uint32(/* id 5, wireType 2 =*/42).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a PortForwardChannel message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PortForwardChannel
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PortForwardChannel} PortForwardChannel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PortForwardChannel.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PortForwardChannel();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.open = $root.hbb.PortForwardOpen.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        message.opened = $root.hbb.PortForwardOpened.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.data = $root.hbb.PortForwardData.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        message.close = $root.hbb.PortForwardClose.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 5: {
                        message.window_update = $root.hbb.PortForwardWindowUpdate.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PortForwardChannel
         * @function getTypeUrl
         * @memberof hbb.PortForwardChannel
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PortForwardChannel.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PortForwardChannel";
        };

        return PortForwardChannel;
    })();

    hbb.Message = (function() {

        /**
         * Properties of a Message.
         * @memberof hbb
         * @interface IMessage
         * @property {hbb.ISignedId|null} [signed_id] Message signed_id
         * @property {hbb.IPublicKey|null} [public_key] Message public_key
         * @property {hbb.ITestDelay|null} [test_delay] Message test_delay
         * @property {hbb.IVideoFrame|null} [video_frame] Message video_frame
         * @property {hbb.ILoginRequest|null} [login_request] Message login_request
         * @property {hbb.ILoginResponse|null} [login_response] Message login_response
         * @property {hbb.IHash|null} [hash] Message hash
         * @property {hbb.IMouseEvent|null} [mouse_event] Message mouse_event
         * @property {hbb.IAudioFrame|null} [audio_frame] Message audio_frame
         * @property {hbb.ICursorData|null} [cursor_data] Message cursor_data
         * @property {hbb.ICursorPosition|null} [cursor_position] Message cursor_position
         * @property {number|null} [cursor_id] Message cursor_id
         * @property {hbb.IKeyEvent|null} [key_event] Message key_event
         * @property {hbb.IClipboard|null} [clipboard] Message clipboard
         * @property {hbb.IFileAction|null} [file_action] Message file_action
         * @property {hbb.IFileResponse|null} [file_response] Message file_response
         * @property {hbb.IMisc|null} [misc] Message misc
         * @property {hbb.ICliprdr|null} [cliprdr] Message cliprdr
         * @property {hbb.IMessageBox|null} [message_box] Message message_box
         * @property {hbb.ISwitchSidesResponse|null} [switch_sides_response] Message switch_sides_response
         * @property {hbb.IVoiceCallRequest|null} [voice_call_request] Message voice_call_request
         * @property {hbb.IVoiceCallResponse|null} [voice_call_response] Message voice_call_response
         * @property {hbb.IPeerInfo|null} [peer_info] Message peer_info
         * @property {hbb.IPointerDeviceEvent|null} [pointer_device_event] Message pointer_device_event
         * @property {hbb.IAuth2FA|null} [auth_2fa] Message auth_2fa
         * @property {hbb.IMultiClipboards|null} [multi_clipboards] Message multi_clipboards
         * @property {hbb.IScreenshotRequest|null} [screenshot_request] Message screenshot_request
         * @property {hbb.IScreenshotResponse|null} [screenshot_response] Message screenshot_response
         * @property {hbb.ITerminalAction|null} [terminal_action] Message terminal_action
         * @property {hbb.ITerminalResponse|null} [terminal_response] Message terminal_response
         * @property {hbb.IPortForwardChannel|null} [port_forward_channel] Message port_forward_channel
         * @property {hbb.IOSLogin|null} [os_login] Message os_login
         */

        /**
         * Constructs a new Message.
         * @memberof hbb
         * @classdesc Represents a Message.
         * @implements IMessage
         * @constructor
         * @param {hbb.IMessage=} [properties] Properties to set
         */
        function Message(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Message signed_id.
         * @member {hbb.ISignedId|null|undefined} signed_id
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.signed_id = null;

        /**
         * Message public_key.
         * @member {hbb.IPublicKey|null|undefined} public_key
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.public_key = null;

        /**
         * Message test_delay.
         * @member {hbb.ITestDelay|null|undefined} test_delay
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.test_delay = null;

        /**
         * Message video_frame.
         * @member {hbb.IVideoFrame|null|undefined} video_frame
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.video_frame = null;

        /**
         * Message login_request.
         * @member {hbb.ILoginRequest|null|undefined} login_request
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.login_request = null;

        /**
         * Message login_response.
         * @member {hbb.ILoginResponse|null|undefined} login_response
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.login_response = null;

        /**
         * Message hash.
         * @member {hbb.IHash|null|undefined} hash
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.hash = null;

        /**
         * Message mouse_event.
         * @member {hbb.IMouseEvent|null|undefined} mouse_event
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.mouse_event = null;

        /**
         * Message audio_frame.
         * @member {hbb.IAudioFrame|null|undefined} audio_frame
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.audio_frame = null;

        /**
         * Message cursor_data.
         * @member {hbb.ICursorData|null|undefined} cursor_data
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.cursor_data = null;

        /**
         * Message cursor_position.
         * @member {hbb.ICursorPosition|null|undefined} cursor_position
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.cursor_position = null;

        /**
         * Message cursor_id.
         * @member {number|null|undefined} cursor_id
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.cursor_id = null;

        /**
         * Message key_event.
         * @member {hbb.IKeyEvent|null|undefined} key_event
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.key_event = null;

        /**
         * Message clipboard.
         * @member {hbb.IClipboard|null|undefined} clipboard
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.clipboard = null;

        /**
         * Message file_action.
         * @member {hbb.IFileAction|null|undefined} file_action
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.file_action = null;

        /**
         * Message file_response.
         * @member {hbb.IFileResponse|null|undefined} file_response
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.file_response = null;

        /**
         * Message misc.
         * @member {hbb.IMisc|null|undefined} misc
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.misc = null;

        /**
         * Message cliprdr.
         * @member {hbb.ICliprdr|null|undefined} cliprdr
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.cliprdr = null;

        /**
         * Message message_box.
         * @member {hbb.IMessageBox|null|undefined} message_box
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.message_box = null;

        /**
         * Message switch_sides_response.
         * @member {hbb.ISwitchSidesResponse|null|undefined} switch_sides_response
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.switch_sides_response = null;

        /**
         * Message voice_call_request.
         * @member {hbb.IVoiceCallRequest|null|undefined} voice_call_request
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.voice_call_request = null;

        /**
         * Message voice_call_response.
         * @member {hbb.IVoiceCallResponse|null|undefined} voice_call_response
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.voice_call_response = null;

        /**
         * Message peer_info.
         * @member {hbb.IPeerInfo|null|undefined} peer_info
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.peer_info = null;

        /**
         * Message pointer_device_event.
         * @member {hbb.IPointerDeviceEvent|null|undefined} pointer_device_event
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.pointer_device_event = null;

        /**
         * Message auth_2fa.
         * @member {hbb.IAuth2FA|null|undefined} auth_2fa
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.auth_2fa = null;

        /**
         * Message multi_clipboards.
         * @member {hbb.IMultiClipboards|null|undefined} multi_clipboards
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.multi_clipboards = null;

        /**
         * Message screenshot_request.
         * @member {hbb.IScreenshotRequest|null|undefined} screenshot_request
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.screenshot_request = null;

        /**
         * Message screenshot_response.
         * @member {hbb.IScreenshotResponse|null|undefined} screenshot_response
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.screenshot_response = null;

        /**
         * Message terminal_action.
         * @member {hbb.ITerminalAction|null|undefined} terminal_action
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.terminal_action = null;

        /**
         * Message terminal_response.
         * @member {hbb.ITerminalResponse|null|undefined} terminal_response
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.terminal_response = null;

        /**
         * Message port_forward_channel.
         * @member {hbb.IPortForwardChannel|null|undefined} port_forward_channel
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.port_forward_channel = null;

        /**
         * Message os_login.
         * @member {hbb.IOSLogin|null|undefined} os_login
         * @memberof hbb.Message
         * @instance
         */
        Message.prototype.os_login = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * Message union.
         * @member {"signed_id"|"public_key"|"test_delay"|"video_frame"|"login_request"|"login_response"|"hash"|"mouse_event"|"audio_frame"|"cursor_data"|"cursor_position"|"cursor_id"|"key_event"|"clipboard"|"file_action"|"file_response"|"misc"|"cliprdr"|"message_box"|"switch_sides_response"|"voice_call_request"|"voice_call_response"|"peer_info"|"pointer_device_event"|"auth_2fa"|"multi_clipboards"|"screenshot_request"|"screenshot_response"|"terminal_action"|"terminal_response"|"port_forward_channel"|"os_login"|undefined} union
         * @memberof hbb.Message
         * @instance
         */
        Object.defineProperty(Message.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["signed_id", "public_key", "test_delay", "video_frame", "login_request", "login_response", "hash", "mouse_event", "audio_frame", "cursor_data", "cursor_position", "cursor_id", "key_event", "clipboard", "file_action", "file_response", "misc", "cliprdr", "message_box", "switch_sides_response", "voice_call_request", "voice_call_response", "peer_info", "pointer_device_event", "auth_2fa", "multi_clipboards", "screenshot_request", "screenshot_response", "terminal_action", "terminal_response", "port_forward_channel", "os_login"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified Message message. Does not implicitly {@link hbb.Message.verify|verify} messages.
         * @function encode
         * @memberof hbb.Message
         * @static
         * @param {hbb.IMessage} message Message message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Message.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.signed_id != null && Object.hasOwnProperty.call(message, "signed_id"))
                $root.hbb.SignedId.encode(message.signed_id, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            if (message.public_key != null && Object.hasOwnProperty.call(message, "public_key"))
                $root.hbb.PublicKey.encode(message.public_key, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
            if (message.test_delay != null && Object.hasOwnProperty.call(message, "test_delay"))
                $root.hbb.TestDelay.encode(message.test_delay, writer.uint32(/* id 5, wireType 2 =*/42).fork(), q + 1).ldelim();
            if (message.video_frame != null && Object.hasOwnProperty.call(message, "video_frame"))
                $root.hbb.VideoFrame.encode(message.video_frame, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
            if (message.login_request != null && Object.hasOwnProperty.call(message, "login_request"))
                $root.hbb.LoginRequest.encode(message.login_request, writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
            if (message.login_response != null && Object.hasOwnProperty.call(message, "login_response"))
                $root.hbb.LoginResponse.encode(message.login_response, writer.uint32(/* id 8, wireType 2 =*/66).fork(), q + 1).ldelim();
            if (message.hash != null && Object.hasOwnProperty.call(message, "hash"))
                $root.hbb.Hash.encode(message.hash, writer.uint32(/* id 9, wireType 2 =*/74).fork(), q + 1).ldelim();
            if (message.mouse_event != null && Object.hasOwnProperty.call(message, "mouse_event"))
                $root.hbb.MouseEvent.encode(message.mouse_event, writer.uint32(/* id 10, wireType 2 =*/82).fork(), q + 1).ldelim();
            if (message.audio_frame != null && Object.hasOwnProperty.call(message, "audio_frame"))
                $root.hbb.AudioFrame.encode(message.audio_frame, writer.uint32(/* id 11, wireType 2 =*/90).fork(), q + 1).ldelim();
            if (message.cursor_data != null && Object.hasOwnProperty.call(message, "cursor_data"))
                $root.hbb.CursorData.encode(message.cursor_data, writer.uint32(/* id 12, wireType 2 =*/98).fork(), q + 1).ldelim();
            if (message.cursor_position != null && Object.hasOwnProperty.call(message, "cursor_position"))
                $root.hbb.CursorPosition.encode(message.cursor_position, writer.uint32(/* id 13, wireType 2 =*/106).fork(), q + 1).ldelim();
            if (message.cursor_id != null && Object.hasOwnProperty.call(message, "cursor_id"))
                writer.uint32(/* id 14, wireType 0 =*/112).uint64(message.cursor_id);
            if (message.key_event != null && Object.hasOwnProperty.call(message, "key_event"))
                $root.hbb.KeyEvent.encode(message.key_event, writer.uint32(/* id 15, wireType 2 =*/122).fork(), q + 1).ldelim();
            if (message.clipboard != null && Object.hasOwnProperty.call(message, "clipboard"))
                $root.hbb.Clipboard.encode(message.clipboard, writer.uint32(/* id 16, wireType 2 =*/130).fork(), q + 1).ldelim();
            if (message.file_action != null && Object.hasOwnProperty.call(message, "file_action"))
                $root.hbb.FileAction.encode(message.file_action, writer.uint32(/* id 17, wireType 2 =*/138).fork(), q + 1).ldelim();
            if (message.file_response != null && Object.hasOwnProperty.call(message, "file_response"))
                $root.hbb.FileResponse.encode(message.file_response, writer.uint32(/* id 18, wireType 2 =*/146).fork(), q + 1).ldelim();
            if (message.misc != null && Object.hasOwnProperty.call(message, "misc"))
                $root.hbb.Misc.encode(message.misc, writer.uint32(/* id 19, wireType 2 =*/154).fork(), q + 1).ldelim();
            if (message.cliprdr != null && Object.hasOwnProperty.call(message, "cliprdr"))
                $root.hbb.Cliprdr.encode(message.cliprdr, writer.uint32(/* id 20, wireType 2 =*/162).fork(), q + 1).ldelim();
            if (message.message_box != null && Object.hasOwnProperty.call(message, "message_box"))
                $root.hbb.MessageBox.encode(message.message_box, writer.uint32(/* id 21, wireType 2 =*/170).fork(), q + 1).ldelim();
            if (message.switch_sides_response != null && Object.hasOwnProperty.call(message, "switch_sides_response"))
                $root.hbb.SwitchSidesResponse.encode(message.switch_sides_response, writer.uint32(/* id 22, wireType 2 =*/178).fork(), q + 1).ldelim();
            if (message.voice_call_request != null && Object.hasOwnProperty.call(message, "voice_call_request"))
                $root.hbb.VoiceCallRequest.encode(message.voice_call_request, writer.uint32(/* id 23, wireType 2 =*/186).fork(), q + 1).ldelim();
            if (message.voice_call_response != null && Object.hasOwnProperty.call(message, "voice_call_response"))
                $root.hbb.VoiceCallResponse.encode(message.voice_call_response, writer.uint32(/* id 24, wireType 2 =*/194).fork(), q + 1).ldelim();
            if (message.peer_info != null && Object.hasOwnProperty.call(message, "peer_info"))
                $root.hbb.PeerInfo.encode(message.peer_info, writer.uint32(/* id 25, wireType 2 =*/202).fork(), q + 1).ldelim();
            if (message.pointer_device_event != null && Object.hasOwnProperty.call(message, "pointer_device_event"))
                $root.hbb.PointerDeviceEvent.encode(message.pointer_device_event, writer.uint32(/* id 26, wireType 2 =*/210).fork(), q + 1).ldelim();
            if (message.auth_2fa != null && Object.hasOwnProperty.call(message, "auth_2fa"))
                $root.hbb.Auth2FA.encode(message.auth_2fa, writer.uint32(/* id 27, wireType 2 =*/218).fork(), q + 1).ldelim();
            if (message.multi_clipboards != null && Object.hasOwnProperty.call(message, "multi_clipboards"))
                $root.hbb.MultiClipboards.encode(message.multi_clipboards, writer.uint32(/* id 28, wireType 2 =*/226).fork(), q + 1).ldelim();
            if (message.screenshot_request != null && Object.hasOwnProperty.call(message, "screenshot_request"))
                $root.hbb.ScreenshotRequest.encode(message.screenshot_request, writer.uint32(/* id 29, wireType 2 =*/234).fork(), q + 1).ldelim();
            if (message.screenshot_response != null && Object.hasOwnProperty.call(message, "screenshot_response"))
                $root.hbb.ScreenshotResponse.encode(message.screenshot_response, writer.uint32(/* id 30, wireType 2 =*/242).fork(), q + 1).ldelim();
            if (message.terminal_action != null && Object.hasOwnProperty.call(message, "terminal_action"))
                $root.hbb.TerminalAction.encode(message.terminal_action, writer.uint32(/* id 31, wireType 2 =*/250).fork(), q + 1).ldelim();
            if (message.terminal_response != null && Object.hasOwnProperty.call(message, "terminal_response"))
                $root.hbb.TerminalResponse.encode(message.terminal_response, writer.uint32(/* id 32, wireType 2 =*/258).fork(), q + 1).ldelim();
            if (message.port_forward_channel != null && Object.hasOwnProperty.call(message, "port_forward_channel"))
                $root.hbb.PortForwardChannel.encode(message.port_forward_channel, writer.uint32(/* id 33, wireType 2 =*/266).fork(), q + 1).ldelim();
            if (message.os_login != null && Object.hasOwnProperty.call(message, "os_login"))
                $root.hbb.OSLogin.encode(message.os_login, writer.uint32(/* id 34, wireType 2 =*/274).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a Message message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.Message
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.Message} Message
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Message.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.Message();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 3: {
                        message.signed_id = $root.hbb.SignedId.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        message.public_key = $root.hbb.PublicKey.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 5: {
                        message.test_delay = $root.hbb.TestDelay.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 6: {
                        message.video_frame = $root.hbb.VideoFrame.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 7: {
                        message.login_request = $root.hbb.LoginRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 8: {
                        message.login_response = $root.hbb.LoginResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 9: {
                        message.hash = $root.hbb.Hash.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 10: {
                        message.mouse_event = $root.hbb.MouseEvent.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 11: {
                        message.audio_frame = $root.hbb.AudioFrame.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 12: {
                        message.cursor_data = $root.hbb.CursorData.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 13: {
                        message.cursor_position = $root.hbb.CursorPosition.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 14: {
                        message.cursor_id = reader.uint64();
                        break;
                    }
                case 15: {
                        message.key_event = $root.hbb.KeyEvent.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 16: {
                        message.clipboard = $root.hbb.Clipboard.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 17: {
                        message.file_action = $root.hbb.FileAction.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 18: {
                        message.file_response = $root.hbb.FileResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 19: {
                        message.misc = $root.hbb.Misc.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 20: {
                        message.cliprdr = $root.hbb.Cliprdr.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 21: {
                        message.message_box = $root.hbb.MessageBox.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 22: {
                        message.switch_sides_response = $root.hbb.SwitchSidesResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 23: {
                        message.voice_call_request = $root.hbb.VoiceCallRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 24: {
                        message.voice_call_response = $root.hbb.VoiceCallResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 25: {
                        message.peer_info = $root.hbb.PeerInfo.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 26: {
                        message.pointer_device_event = $root.hbb.PointerDeviceEvent.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 27: {
                        message.auth_2fa = $root.hbb.Auth2FA.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 28: {
                        message.multi_clipboards = $root.hbb.MultiClipboards.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 29: {
                        message.screenshot_request = $root.hbb.ScreenshotRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 30: {
                        message.screenshot_response = $root.hbb.ScreenshotResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 31: {
                        message.terminal_action = $root.hbb.TerminalAction.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 32: {
                        message.terminal_response = $root.hbb.TerminalResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 33: {
                        message.port_forward_channel = $root.hbb.PortForwardChannel.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 34: {
                        message.os_login = $root.hbb.OSLogin.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for Message
         * @function getTypeUrl
         * @memberof hbb.Message
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Message.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.Message";
        };

        return Message;
    })();

    hbb.IdPk = (function() {

        /**
         * Properties of an IdPk.
         * @memberof hbb
         * @interface IIdPk
         * @property {string|null} [id] IdPk id
         * @property {Uint8Array|null} [pk] IdPk pk
         * @property {string|null} [dtls_fingerprint] IdPk dtls_fingerprint
         * @property {number|null} [kx_version] IdPk kx_version
         */

        /**
         * Constructs a new IdPk.
         * @memberof hbb
         * @classdesc Represents an IdPk.
         * @implements IIdPk
         * @constructor
         * @param {hbb.IIdPk=} [properties] Properties to set
         */
        function IdPk(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * IdPk id.
         * @member {string} id
         * @memberof hbb.IdPk
         * @instance
         */
        IdPk.prototype.id = "";

        /**
         * IdPk pk.
         * @member {Uint8Array} pk
         * @memberof hbb.IdPk
         * @instance
         */
        IdPk.prototype.pk = $util.newBuffer([]);

        /**
         * IdPk dtls_fingerprint.
         * @member {string} dtls_fingerprint
         * @memberof hbb.IdPk
         * @instance
         */
        IdPk.prototype.dtls_fingerprint = "";

        /**
         * IdPk kx_version.
         * @member {number} kx_version
         * @memberof hbb.IdPk
         * @instance
         */
        IdPk.prototype.kx_version = 0;

        /**
         * Encodes the specified IdPk message. Does not implicitly {@link hbb.IdPk.verify|verify} messages.
         * @function encode
         * @memberof hbb.IdPk
         * @static
         * @param {hbb.IIdPk} message IdPk message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        IdPk.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.pk != null && Object.hasOwnProperty.call(message, "pk"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.pk);
            if (message.dtls_fingerprint != null && Object.hasOwnProperty.call(message, "dtls_fingerprint"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.dtls_fingerprint);
            if (message.kx_version != null && Object.hasOwnProperty.call(message, "kx_version"))
                writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.kx_version);
            return writer;
        };

        /**
         * Decodes an IdPk message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.IdPk
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.IdPk} IdPk
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        IdPk.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.IdPk();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                case 2: {
                        message.pk = reader.bytes();
                        break;
                    }
                case 3: {
                        message.dtls_fingerprint = reader.string();
                        break;
                    }
                case 4: {
                        message.kx_version = reader.uint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for IdPk
         * @function getTypeUrl
         * @memberof hbb.IdPk
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        IdPk.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.IdPk";
        };

        return IdPk;
    })();

    hbb.RegisterPeer = (function() {

        /**
         * Properties of a RegisterPeer.
         * @memberof hbb
         * @interface IRegisterPeer
         * @property {string|null} [id] RegisterPeer id
         * @property {number|null} [serial] RegisterPeer serial
         */

        /**
         * Constructs a new RegisterPeer.
         * @memberof hbb
         * @classdesc Represents a RegisterPeer.
         * @implements IRegisterPeer
         * @constructor
         * @param {hbb.IRegisterPeer=} [properties] Properties to set
         */
        function RegisterPeer(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RegisterPeer id.
         * @member {string} id
         * @memberof hbb.RegisterPeer
         * @instance
         */
        RegisterPeer.prototype.id = "";

        /**
         * RegisterPeer serial.
         * @member {number} serial
         * @memberof hbb.RegisterPeer
         * @instance
         */
        RegisterPeer.prototype.serial = 0;

        /**
         * Encodes the specified RegisterPeer message. Does not implicitly {@link hbb.RegisterPeer.verify|verify} messages.
         * @function encode
         * @memberof hbb.RegisterPeer
         * @static
         * @param {hbb.IRegisterPeer} message RegisterPeer message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RegisterPeer.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.serial != null && Object.hasOwnProperty.call(message, "serial"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.serial);
            return writer;
        };

        /**
         * Decodes a RegisterPeer message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.RegisterPeer
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.RegisterPeer} RegisterPeer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RegisterPeer.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.RegisterPeer();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                case 2: {
                        message.serial = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for RegisterPeer
         * @function getTypeUrl
         * @memberof hbb.RegisterPeer
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RegisterPeer.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.RegisterPeer";
        };

        return RegisterPeer;
    })();

    /**
     * ConnType enum.
     * @name hbb.ConnType
     * @enum {number}
     * @property {number} DEFAULT_CONN=0 DEFAULT_CONN value
     * @property {number} FILE_TRANSFER=1 FILE_TRANSFER value
     * @property {number} PORT_FORWARD=2 PORT_FORWARD value
     * @property {number} RDP=3 RDP value
     * @property {number} VIEW_CAMERA=4 VIEW_CAMERA value
     * @property {number} TERMINAL=5 TERMINAL value
     */
    hbb.ConnType = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "DEFAULT_CONN"] = 0;
        values[valuesById[1] = "FILE_TRANSFER"] = 1;
        values[valuesById[2] = "PORT_FORWARD"] = 2;
        values[valuesById[3] = "RDP"] = 3;
        values[valuesById[4] = "VIEW_CAMERA"] = 4;
        values[valuesById[5] = "TERMINAL"] = 5;
        return values;
    })();

    hbb.RegisterPeerResponse = (function() {

        /**
         * Properties of a RegisterPeerResponse.
         * @memberof hbb
         * @interface IRegisterPeerResponse
         * @property {boolean|null} [request_pk] RegisterPeerResponse request_pk
         */

        /**
         * Constructs a new RegisterPeerResponse.
         * @memberof hbb
         * @classdesc Represents a RegisterPeerResponse.
         * @implements IRegisterPeerResponse
         * @constructor
         * @param {hbb.IRegisterPeerResponse=} [properties] Properties to set
         */
        function RegisterPeerResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RegisterPeerResponse request_pk.
         * @member {boolean} request_pk
         * @memberof hbb.RegisterPeerResponse
         * @instance
         */
        RegisterPeerResponse.prototype.request_pk = false;

        /**
         * Encodes the specified RegisterPeerResponse message. Does not implicitly {@link hbb.RegisterPeerResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.RegisterPeerResponse
         * @static
         * @param {hbb.IRegisterPeerResponse} message RegisterPeerResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RegisterPeerResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.request_pk != null && Object.hasOwnProperty.call(message, "request_pk"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.request_pk);
            return writer;
        };

        /**
         * Decodes a RegisterPeerResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.RegisterPeerResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.RegisterPeerResponse} RegisterPeerResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RegisterPeerResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.RegisterPeerResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 2: {
                        message.request_pk = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for RegisterPeerResponse
         * @function getTypeUrl
         * @memberof hbb.RegisterPeerResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RegisterPeerResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.RegisterPeerResponse";
        };

        return RegisterPeerResponse;
    })();

    hbb.PunchHoleRequest = (function() {

        /**
         * Properties of a PunchHoleRequest.
         * @memberof hbb
         * @interface IPunchHoleRequest
         * @property {string|null} [id] PunchHoleRequest id
         * @property {hbb.NatType|null} [nat_type] PunchHoleRequest nat_type
         * @property {string|null} [licence_key] PunchHoleRequest licence_key
         * @property {hbb.ConnType|null} [conn_type] PunchHoleRequest conn_type
         * @property {string|null} [token] PunchHoleRequest token
         * @property {string|null} [version] PunchHoleRequest version
         * @property {number|null} [udp_port] PunchHoleRequest udp_port
         * @property {boolean|null} [force_relay] PunchHoleRequest force_relay
         * @property {number|null} [upnp_port] PunchHoleRequest upnp_port
         * @property {Uint8Array|null} [socket_addr_v6] PunchHoleRequest socket_addr_v6
         * @property {string|null} [switch_code] PunchHoleRequest switch_code
         * @property {string|null} [webrtc_sdp_offer] PunchHoleRequest webrtc_sdp_offer
         */

        /**
         * Constructs a new PunchHoleRequest.
         * @memberof hbb
         * @classdesc Represents a PunchHoleRequest.
         * @implements IPunchHoleRequest
         * @constructor
         * @param {hbb.IPunchHoleRequest=} [properties] Properties to set
         */
        function PunchHoleRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PunchHoleRequest id.
         * @member {string} id
         * @memberof hbb.PunchHoleRequest
         * @instance
         */
        PunchHoleRequest.prototype.id = "";

        /**
         * PunchHoleRequest nat_type.
         * @member {hbb.NatType} nat_type
         * @memberof hbb.PunchHoleRequest
         * @instance
         */
        PunchHoleRequest.prototype.nat_type = 0;

        /**
         * PunchHoleRequest licence_key.
         * @member {string} licence_key
         * @memberof hbb.PunchHoleRequest
         * @instance
         */
        PunchHoleRequest.prototype.licence_key = "";

        /**
         * PunchHoleRequest conn_type.
         * @member {hbb.ConnType} conn_type
         * @memberof hbb.PunchHoleRequest
         * @instance
         */
        PunchHoleRequest.prototype.conn_type = 0;

        /**
         * PunchHoleRequest token.
         * @member {string} token
         * @memberof hbb.PunchHoleRequest
         * @instance
         */
        PunchHoleRequest.prototype.token = "";

        /**
         * PunchHoleRequest version.
         * @member {string} version
         * @memberof hbb.PunchHoleRequest
         * @instance
         */
        PunchHoleRequest.prototype.version = "";

        /**
         * PunchHoleRequest udp_port.
         * @member {number} udp_port
         * @memberof hbb.PunchHoleRequest
         * @instance
         */
        PunchHoleRequest.prototype.udp_port = 0;

        /**
         * PunchHoleRequest force_relay.
         * @member {boolean} force_relay
         * @memberof hbb.PunchHoleRequest
         * @instance
         */
        PunchHoleRequest.prototype.force_relay = false;

        /**
         * PunchHoleRequest upnp_port.
         * @member {number} upnp_port
         * @memberof hbb.PunchHoleRequest
         * @instance
         */
        PunchHoleRequest.prototype.upnp_port = 0;

        /**
         * PunchHoleRequest socket_addr_v6.
         * @member {Uint8Array} socket_addr_v6
         * @memberof hbb.PunchHoleRequest
         * @instance
         */
        PunchHoleRequest.prototype.socket_addr_v6 = $util.newBuffer([]);

        /**
         * PunchHoleRequest switch_code.
         * @member {string} switch_code
         * @memberof hbb.PunchHoleRequest
         * @instance
         */
        PunchHoleRequest.prototype.switch_code = "";

        /**
         * PunchHoleRequest webrtc_sdp_offer.
         * @member {string} webrtc_sdp_offer
         * @memberof hbb.PunchHoleRequest
         * @instance
         */
        PunchHoleRequest.prototype.webrtc_sdp_offer = "";

        /**
         * Encodes the specified PunchHoleRequest message. Does not implicitly {@link hbb.PunchHoleRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.PunchHoleRequest
         * @static
         * @param {hbb.IPunchHoleRequest} message PunchHoleRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PunchHoleRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.nat_type != null && Object.hasOwnProperty.call(message, "nat_type"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.nat_type);
            if (message.licence_key != null && Object.hasOwnProperty.call(message, "licence_key"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.licence_key);
            if (message.conn_type != null && Object.hasOwnProperty.call(message, "conn_type"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.conn_type);
            if (message.token != null && Object.hasOwnProperty.call(message, "token"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.token);
            if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.version);
            if (message.udp_port != null && Object.hasOwnProperty.call(message, "udp_port"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.udp_port);
            if (message.force_relay != null && Object.hasOwnProperty.call(message, "force_relay"))
                writer.uint32(/* id 8, wireType 0 =*/64).bool(message.force_relay);
            if (message.upnp_port != null && Object.hasOwnProperty.call(message, "upnp_port"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.upnp_port);
            if (message.socket_addr_v6 != null && Object.hasOwnProperty.call(message, "socket_addr_v6"))
                writer.uint32(/* id 10, wireType 2 =*/82).bytes(message.socket_addr_v6);
            if (message.switch_code != null && Object.hasOwnProperty.call(message, "switch_code"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.switch_code);
            if (message.webrtc_sdp_offer != null && Object.hasOwnProperty.call(message, "webrtc_sdp_offer"))
                writer.uint32(/* id 12, wireType 2 =*/98).string(message.webrtc_sdp_offer);
            return writer;
        };

        /**
         * Decodes a PunchHoleRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PunchHoleRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PunchHoleRequest} PunchHoleRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PunchHoleRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PunchHoleRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                case 2: {
                        message.nat_type = reader.int32();
                        break;
                    }
                case 3: {
                        message.licence_key = reader.string();
                        break;
                    }
                case 4: {
                        message.conn_type = reader.int32();
                        break;
                    }
                case 5: {
                        message.token = reader.string();
                        break;
                    }
                case 6: {
                        message.version = reader.string();
                        break;
                    }
                case 7: {
                        message.udp_port = reader.int32();
                        break;
                    }
                case 8: {
                        message.force_relay = reader.bool();
                        break;
                    }
                case 9: {
                        message.upnp_port = reader.int32();
                        break;
                    }
                case 10: {
                        message.socket_addr_v6 = reader.bytes();
                        break;
                    }
                case 11: {
                        message.switch_code = reader.string();
                        break;
                    }
                case 12: {
                        message.webrtc_sdp_offer = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PunchHoleRequest
         * @function getTypeUrl
         * @memberof hbb.PunchHoleRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PunchHoleRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PunchHoleRequest";
        };

        return PunchHoleRequest;
    })();

    hbb.ControlPermissions = (function() {

        /**
         * Properties of a ControlPermissions.
         * @memberof hbb
         * @interface IControlPermissions
         * @property {number|null} [permissions] ControlPermissions permissions
         */

        /**
         * Constructs a new ControlPermissions.
         * @memberof hbb
         * @classdesc Represents a ControlPermissions.
         * @implements IControlPermissions
         * @constructor
         * @param {hbb.IControlPermissions=} [properties] Properties to set
         */
        function ControlPermissions(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ControlPermissions permissions.
         * @member {number} permissions
         * @memberof hbb.ControlPermissions
         * @instance
         */
        ControlPermissions.prototype.permissions = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Encodes the specified ControlPermissions message. Does not implicitly {@link hbb.ControlPermissions.verify|verify} messages.
         * @function encode
         * @memberof hbb.ControlPermissions
         * @static
         * @param {hbb.IControlPermissions} message ControlPermissions message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ControlPermissions.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.permissions != null && Object.hasOwnProperty.call(message, "permissions"))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.permissions);
            return writer;
        };

        /**
         * Decodes a ControlPermissions message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ControlPermissions
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ControlPermissions} ControlPermissions
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ControlPermissions.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ControlPermissions();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.permissions = reader.uint64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ControlPermissions
         * @function getTypeUrl
         * @memberof hbb.ControlPermissions
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ControlPermissions.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ControlPermissions";
        };

        /**
         * Permission enum.
         * @name hbb.ControlPermissions.Permission
         * @enum {number}
         * @property {number} keyboard=0 keyboard value
         * @property {number} remote_printer=1 remote_printer value
         * @property {number} clipboard=2 clipboard value
         * @property {number} file=3 file value
         * @property {number} audio=4 audio value
         * @property {number} camera=5 camera value
         * @property {number} terminal=6 terminal value
         * @property {number} tunnel=7 tunnel value
         * @property {number} restart=8 restart value
         * @property {number} recording=9 recording value
         * @property {number} block_input=10 block_input value
         * @property {number} remote_modify=11 remote_modify value
         * @property {number} privacy_mode=12 privacy_mode value
         * @property {number} usb=13 usb value
         */
        ControlPermissions.Permission = (function() {
            const valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "keyboard"] = 0;
            values[valuesById[1] = "remote_printer"] = 1;
            values[valuesById[2] = "clipboard"] = 2;
            values[valuesById[3] = "file"] = 3;
            values[valuesById[4] = "audio"] = 4;
            values[valuesById[5] = "camera"] = 5;
            values[valuesById[6] = "terminal"] = 6;
            values[valuesById[7] = "tunnel"] = 7;
            values[valuesById[8] = "restart"] = 8;
            values[valuesById[9] = "recording"] = 9;
            values[valuesById[10] = "block_input"] = 10;
            values[valuesById[11] = "remote_modify"] = 11;
            values[valuesById[12] = "privacy_mode"] = 12;
            values[valuesById[13] = "usb"] = 13;
            return values;
        })();

        return ControlPermissions;
    })();

    hbb.ControlledContext = (function() {

        /**
         * Properties of a ControlledContext.
         * @memberof hbb
         * @interface IControlledContext
         * @property {string|null} [conn_audit_ref] ControlledContext conn_audit_ref
         */

        /**
         * Constructs a new ControlledContext.
         * @memberof hbb
         * @classdesc Represents a ControlledContext.
         * @implements IControlledContext
         * @constructor
         * @param {hbb.IControlledContext=} [properties] Properties to set
         */
        function ControlledContext(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ControlledContext conn_audit_ref.
         * @member {string} conn_audit_ref
         * @memberof hbb.ControlledContext
         * @instance
         */
        ControlledContext.prototype.conn_audit_ref = "";

        /**
         * Encodes the specified ControlledContext message. Does not implicitly {@link hbb.ControlledContext.verify|verify} messages.
         * @function encode
         * @memberof hbb.ControlledContext
         * @static
         * @param {hbb.IControlledContext} message ControlledContext message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ControlledContext.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.conn_audit_ref != null && Object.hasOwnProperty.call(message, "conn_audit_ref"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.conn_audit_ref);
            return writer;
        };

        /**
         * Decodes a ControlledContext message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ControlledContext
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ControlledContext} ControlledContext
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ControlledContext.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ControlledContext();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.conn_audit_ref = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ControlledContext
         * @function getTypeUrl
         * @memberof hbb.ControlledContext
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ControlledContext.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ControlledContext";
        };

        return ControlledContext;
    })();

    hbb.PunchHole = (function() {

        /**
         * Properties of a PunchHole.
         * @memberof hbb
         * @interface IPunchHole
         * @property {Uint8Array|null} [socket_addr] PunchHole socket_addr
         * @property {string|null} [relay_server] PunchHole relay_server
         * @property {hbb.NatType|null} [nat_type] PunchHole nat_type
         * @property {number|null} [udp_port] PunchHole udp_port
         * @property {boolean|null} [force_relay] PunchHole force_relay
         * @property {number|null} [upnp_port] PunchHole upnp_port
         * @property {Uint8Array|null} [socket_addr_v6] PunchHole socket_addr_v6
         * @property {hbb.IControlPermissions|null} [control_permissions] PunchHole control_permissions
         * @property {hbb.IControlledContext|null} [controlled_context] PunchHole controlled_context
         * @property {string|null} [webrtc_sdp_offer] PunchHole webrtc_sdp_offer
         */

        /**
         * Constructs a new PunchHole.
         * @memberof hbb
         * @classdesc Represents a PunchHole.
         * @implements IPunchHole
         * @constructor
         * @param {hbb.IPunchHole=} [properties] Properties to set
         */
        function PunchHole(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PunchHole socket_addr.
         * @member {Uint8Array} socket_addr
         * @memberof hbb.PunchHole
         * @instance
         */
        PunchHole.prototype.socket_addr = $util.newBuffer([]);

        /**
         * PunchHole relay_server.
         * @member {string} relay_server
         * @memberof hbb.PunchHole
         * @instance
         */
        PunchHole.prototype.relay_server = "";

        /**
         * PunchHole nat_type.
         * @member {hbb.NatType} nat_type
         * @memberof hbb.PunchHole
         * @instance
         */
        PunchHole.prototype.nat_type = 0;

        /**
         * PunchHole udp_port.
         * @member {number} udp_port
         * @memberof hbb.PunchHole
         * @instance
         */
        PunchHole.prototype.udp_port = 0;

        /**
         * PunchHole force_relay.
         * @member {boolean} force_relay
         * @memberof hbb.PunchHole
         * @instance
         */
        PunchHole.prototype.force_relay = false;

        /**
         * PunchHole upnp_port.
         * @member {number} upnp_port
         * @memberof hbb.PunchHole
         * @instance
         */
        PunchHole.prototype.upnp_port = 0;

        /**
         * PunchHole socket_addr_v6.
         * @member {Uint8Array} socket_addr_v6
         * @memberof hbb.PunchHole
         * @instance
         */
        PunchHole.prototype.socket_addr_v6 = $util.newBuffer([]);

        /**
         * PunchHole control_permissions.
         * @member {hbb.IControlPermissions|null|undefined} control_permissions
         * @memberof hbb.PunchHole
         * @instance
         */
        PunchHole.prototype.control_permissions = null;

        /**
         * PunchHole controlled_context.
         * @member {hbb.IControlledContext|null|undefined} controlled_context
         * @memberof hbb.PunchHole
         * @instance
         */
        PunchHole.prototype.controlled_context = null;

        /**
         * PunchHole webrtc_sdp_offer.
         * @member {string} webrtc_sdp_offer
         * @memberof hbb.PunchHole
         * @instance
         */
        PunchHole.prototype.webrtc_sdp_offer = "";

        /**
         * Encodes the specified PunchHole message. Does not implicitly {@link hbb.PunchHole.verify|verify} messages.
         * @function encode
         * @memberof hbb.PunchHole
         * @static
         * @param {hbb.IPunchHole} message PunchHole message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PunchHole.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.socket_addr != null && Object.hasOwnProperty.call(message, "socket_addr"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.socket_addr);
            if (message.relay_server != null && Object.hasOwnProperty.call(message, "relay_server"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.relay_server);
            if (message.nat_type != null && Object.hasOwnProperty.call(message, "nat_type"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.nat_type);
            if (message.udp_port != null && Object.hasOwnProperty.call(message, "udp_port"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.udp_port);
            if (message.force_relay != null && Object.hasOwnProperty.call(message, "force_relay"))
                writer.uint32(/* id 5, wireType 0 =*/40).bool(message.force_relay);
            if (message.upnp_port != null && Object.hasOwnProperty.call(message, "upnp_port"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.upnp_port);
            if (message.socket_addr_v6 != null && Object.hasOwnProperty.call(message, "socket_addr_v6"))
                writer.uint32(/* id 7, wireType 2 =*/58).bytes(message.socket_addr_v6);
            if (message.control_permissions != null && Object.hasOwnProperty.call(message, "control_permissions"))
                $root.hbb.ControlPermissions.encode(message.control_permissions, writer.uint32(/* id 8, wireType 2 =*/66).fork(), q + 1).ldelim();
            if (message.controlled_context != null && Object.hasOwnProperty.call(message, "controlled_context"))
                $root.hbb.ControlledContext.encode(message.controlled_context, writer.uint32(/* id 9, wireType 2 =*/74).fork(), q + 1).ldelim();
            if (message.webrtc_sdp_offer != null && Object.hasOwnProperty.call(message, "webrtc_sdp_offer"))
                writer.uint32(/* id 10, wireType 2 =*/82).string(message.webrtc_sdp_offer);
            return writer;
        };

        /**
         * Decodes a PunchHole message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PunchHole
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PunchHole} PunchHole
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PunchHole.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PunchHole();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.socket_addr = reader.bytes();
                        break;
                    }
                case 2: {
                        message.relay_server = reader.string();
                        break;
                    }
                case 3: {
                        message.nat_type = reader.int32();
                        break;
                    }
                case 4: {
                        message.udp_port = reader.int32();
                        break;
                    }
                case 5: {
                        message.force_relay = reader.bool();
                        break;
                    }
                case 6: {
                        message.upnp_port = reader.int32();
                        break;
                    }
                case 7: {
                        message.socket_addr_v6 = reader.bytes();
                        break;
                    }
                case 8: {
                        message.control_permissions = $root.hbb.ControlPermissions.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 9: {
                        message.controlled_context = $root.hbb.ControlledContext.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 10: {
                        message.webrtc_sdp_offer = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PunchHole
         * @function getTypeUrl
         * @memberof hbb.PunchHole
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PunchHole.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PunchHole";
        };

        return PunchHole;
    })();

    hbb.TestNatRequest = (function() {

        /**
         * Properties of a TestNatRequest.
         * @memberof hbb
         * @interface ITestNatRequest
         * @property {number|null} [serial] TestNatRequest serial
         */

        /**
         * Constructs a new TestNatRequest.
         * @memberof hbb
         * @classdesc Represents a TestNatRequest.
         * @implements ITestNatRequest
         * @constructor
         * @param {hbb.ITestNatRequest=} [properties] Properties to set
         */
        function TestNatRequest(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TestNatRequest serial.
         * @member {number} serial
         * @memberof hbb.TestNatRequest
         * @instance
         */
        TestNatRequest.prototype.serial = 0;

        /**
         * Encodes the specified TestNatRequest message. Does not implicitly {@link hbb.TestNatRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.TestNatRequest
         * @static
         * @param {hbb.ITestNatRequest} message TestNatRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TestNatRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.serial != null && Object.hasOwnProperty.call(message, "serial"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.serial);
            return writer;
        };

        /**
         * Decodes a TestNatRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TestNatRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TestNatRequest} TestNatRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TestNatRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TestNatRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.serial = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TestNatRequest
         * @function getTypeUrl
         * @memberof hbb.TestNatRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TestNatRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TestNatRequest";
        };

        return TestNatRequest;
    })();

    hbb.TestNatResponse = (function() {

        /**
         * Properties of a TestNatResponse.
         * @memberof hbb
         * @interface ITestNatResponse
         * @property {number|null} [port] TestNatResponse port
         * @property {hbb.IConfigUpdate|null} [cu] TestNatResponse cu
         */

        /**
         * Constructs a new TestNatResponse.
         * @memberof hbb
         * @classdesc Represents a TestNatResponse.
         * @implements ITestNatResponse
         * @constructor
         * @param {hbb.ITestNatResponse=} [properties] Properties to set
         */
        function TestNatResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TestNatResponse port.
         * @member {number} port
         * @memberof hbb.TestNatResponse
         * @instance
         */
        TestNatResponse.prototype.port = 0;

        /**
         * TestNatResponse cu.
         * @member {hbb.IConfigUpdate|null|undefined} cu
         * @memberof hbb.TestNatResponse
         * @instance
         */
        TestNatResponse.prototype.cu = null;

        /**
         * Encodes the specified TestNatResponse message. Does not implicitly {@link hbb.TestNatResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.TestNatResponse
         * @static
         * @param {hbb.ITestNatResponse} message TestNatResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TestNatResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.port != null && Object.hasOwnProperty.call(message, "port"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.port);
            if (message.cu != null && Object.hasOwnProperty.call(message, "cu"))
                $root.hbb.ConfigUpdate.encode(message.cu, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a TestNatResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.TestNatResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.TestNatResponse} TestNatResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TestNatResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.TestNatResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.port = reader.int32();
                        break;
                    }
                case 2: {
                        message.cu = $root.hbb.ConfigUpdate.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for TestNatResponse
         * @function getTypeUrl
         * @memberof hbb.TestNatResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TestNatResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.TestNatResponse";
        };

        return TestNatResponse;
    })();

    /**
     * NatType enum.
     * @name hbb.NatType
     * @enum {number}
     * @property {number} UNKNOWN_NAT=0 UNKNOWN_NAT value
     * @property {number} ASYMMETRIC=1 ASYMMETRIC value
     * @property {number} SYMMETRIC=2 SYMMETRIC value
     */
    hbb.NatType = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "UNKNOWN_NAT"] = 0;
        values[valuesById[1] = "ASYMMETRIC"] = 1;
        values[valuesById[2] = "SYMMETRIC"] = 2;
        return values;
    })();

    hbb.PunchHoleSent = (function() {

        /**
         * Properties of a PunchHoleSent.
         * @memberof hbb
         * @interface IPunchHoleSent
         * @property {Uint8Array|null} [socket_addr] PunchHoleSent socket_addr
         * @property {string|null} [id] PunchHoleSent id
         * @property {string|null} [relay_server] PunchHoleSent relay_server
         * @property {hbb.NatType|null} [nat_type] PunchHoleSent nat_type
         * @property {string|null} [version] PunchHoleSent version
         * @property {number|null} [upnp_port] PunchHoleSent upnp_port
         * @property {Uint8Array|null} [socket_addr_v6] PunchHoleSent socket_addr_v6
         * @property {string|null} [webrtc_sdp_answer] PunchHoleSent webrtc_sdp_answer
         */

        /**
         * Constructs a new PunchHoleSent.
         * @memberof hbb
         * @classdesc Represents a PunchHoleSent.
         * @implements IPunchHoleSent
         * @constructor
         * @param {hbb.IPunchHoleSent=} [properties] Properties to set
         */
        function PunchHoleSent(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PunchHoleSent socket_addr.
         * @member {Uint8Array} socket_addr
         * @memberof hbb.PunchHoleSent
         * @instance
         */
        PunchHoleSent.prototype.socket_addr = $util.newBuffer([]);

        /**
         * PunchHoleSent id.
         * @member {string} id
         * @memberof hbb.PunchHoleSent
         * @instance
         */
        PunchHoleSent.prototype.id = "";

        /**
         * PunchHoleSent relay_server.
         * @member {string} relay_server
         * @memberof hbb.PunchHoleSent
         * @instance
         */
        PunchHoleSent.prototype.relay_server = "";

        /**
         * PunchHoleSent nat_type.
         * @member {hbb.NatType} nat_type
         * @memberof hbb.PunchHoleSent
         * @instance
         */
        PunchHoleSent.prototype.nat_type = 0;

        /**
         * PunchHoleSent version.
         * @member {string} version
         * @memberof hbb.PunchHoleSent
         * @instance
         */
        PunchHoleSent.prototype.version = "";

        /**
         * PunchHoleSent upnp_port.
         * @member {number} upnp_port
         * @memberof hbb.PunchHoleSent
         * @instance
         */
        PunchHoleSent.prototype.upnp_port = 0;

        /**
         * PunchHoleSent socket_addr_v6.
         * @member {Uint8Array} socket_addr_v6
         * @memberof hbb.PunchHoleSent
         * @instance
         */
        PunchHoleSent.prototype.socket_addr_v6 = $util.newBuffer([]);

        /**
         * PunchHoleSent webrtc_sdp_answer.
         * @member {string} webrtc_sdp_answer
         * @memberof hbb.PunchHoleSent
         * @instance
         */
        PunchHoleSent.prototype.webrtc_sdp_answer = "";

        /**
         * Encodes the specified PunchHoleSent message. Does not implicitly {@link hbb.PunchHoleSent.verify|verify} messages.
         * @function encode
         * @memberof hbb.PunchHoleSent
         * @static
         * @param {hbb.IPunchHoleSent} message PunchHoleSent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PunchHoleSent.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.socket_addr != null && Object.hasOwnProperty.call(message, "socket_addr"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.socket_addr);
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.id);
            if (message.relay_server != null && Object.hasOwnProperty.call(message, "relay_server"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.relay_server);
            if (message.nat_type != null && Object.hasOwnProperty.call(message, "nat_type"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.nat_type);
            if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.version);
            if (message.upnp_port != null && Object.hasOwnProperty.call(message, "upnp_port"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.upnp_port);
            if (message.socket_addr_v6 != null && Object.hasOwnProperty.call(message, "socket_addr_v6"))
                writer.uint32(/* id 7, wireType 2 =*/58).bytes(message.socket_addr_v6);
            if (message.webrtc_sdp_answer != null && Object.hasOwnProperty.call(message, "webrtc_sdp_answer"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.webrtc_sdp_answer);
            return writer;
        };

        /**
         * Decodes a PunchHoleSent message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PunchHoleSent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PunchHoleSent} PunchHoleSent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PunchHoleSent.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PunchHoleSent();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.socket_addr = reader.bytes();
                        break;
                    }
                case 2: {
                        message.id = reader.string();
                        break;
                    }
                case 3: {
                        message.relay_server = reader.string();
                        break;
                    }
                case 4: {
                        message.nat_type = reader.int32();
                        break;
                    }
                case 5: {
                        message.version = reader.string();
                        break;
                    }
                case 6: {
                        message.upnp_port = reader.int32();
                        break;
                    }
                case 7: {
                        message.socket_addr_v6 = reader.bytes();
                        break;
                    }
                case 8: {
                        message.webrtc_sdp_answer = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PunchHoleSent
         * @function getTypeUrl
         * @memberof hbb.PunchHoleSent
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PunchHoleSent.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PunchHoleSent";
        };

        return PunchHoleSent;
    })();

    hbb.RegisterPk = (function() {

        /**
         * Properties of a RegisterPk.
         * @memberof hbb
         * @interface IRegisterPk
         * @property {string|null} [id] RegisterPk id
         * @property {Uint8Array|null} [uuid] RegisterPk uuid
         * @property {Uint8Array|null} [pk] RegisterPk pk
         * @property {string|null} [old_id] RegisterPk old_id
         * @property {boolean|null} [no_register_device] RegisterPk no_register_device
         */

        /**
         * Constructs a new RegisterPk.
         * @memberof hbb
         * @classdesc Represents a RegisterPk.
         * @implements IRegisterPk
         * @constructor
         * @param {hbb.IRegisterPk=} [properties] Properties to set
         */
        function RegisterPk(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RegisterPk id.
         * @member {string} id
         * @memberof hbb.RegisterPk
         * @instance
         */
        RegisterPk.prototype.id = "";

        /**
         * RegisterPk uuid.
         * @member {Uint8Array} uuid
         * @memberof hbb.RegisterPk
         * @instance
         */
        RegisterPk.prototype.uuid = $util.newBuffer([]);

        /**
         * RegisterPk pk.
         * @member {Uint8Array} pk
         * @memberof hbb.RegisterPk
         * @instance
         */
        RegisterPk.prototype.pk = $util.newBuffer([]);

        /**
         * RegisterPk old_id.
         * @member {string} old_id
         * @memberof hbb.RegisterPk
         * @instance
         */
        RegisterPk.prototype.old_id = "";

        /**
         * RegisterPk no_register_device.
         * @member {boolean} no_register_device
         * @memberof hbb.RegisterPk
         * @instance
         */
        RegisterPk.prototype.no_register_device = false;

        /**
         * Encodes the specified RegisterPk message. Does not implicitly {@link hbb.RegisterPk.verify|verify} messages.
         * @function encode
         * @memberof hbb.RegisterPk
         * @static
         * @param {hbb.IRegisterPk} message RegisterPk message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RegisterPk.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.uuid != null && Object.hasOwnProperty.call(message, "uuid"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.uuid);
            if (message.pk != null && Object.hasOwnProperty.call(message, "pk"))
                writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.pk);
            if (message.old_id != null && Object.hasOwnProperty.call(message, "old_id"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.old_id);
            if (message.no_register_device != null && Object.hasOwnProperty.call(message, "no_register_device"))
                writer.uint32(/* id 5, wireType 0 =*/40).bool(message.no_register_device);
            return writer;
        };

        /**
         * Decodes a RegisterPk message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.RegisterPk
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.RegisterPk} RegisterPk
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RegisterPk.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.RegisterPk();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                case 2: {
                        message.uuid = reader.bytes();
                        break;
                    }
                case 3: {
                        message.pk = reader.bytes();
                        break;
                    }
                case 4: {
                        message.old_id = reader.string();
                        break;
                    }
                case 5: {
                        message.no_register_device = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for RegisterPk
         * @function getTypeUrl
         * @memberof hbb.RegisterPk
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RegisterPk.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.RegisterPk";
        };

        return RegisterPk;
    })();

    hbb.RegisterPkResponse = (function() {

        /**
         * Properties of a RegisterPkResponse.
         * @memberof hbb
         * @interface IRegisterPkResponse
         * @property {hbb.RegisterPkResponse.Result|null} [result] RegisterPkResponse result
         * @property {number|null} [keep_alive] RegisterPkResponse keep_alive
         */

        /**
         * Constructs a new RegisterPkResponse.
         * @memberof hbb
         * @classdesc Represents a RegisterPkResponse.
         * @implements IRegisterPkResponse
         * @constructor
         * @param {hbb.IRegisterPkResponse=} [properties] Properties to set
         */
        function RegisterPkResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RegisterPkResponse result.
         * @member {hbb.RegisterPkResponse.Result} result
         * @memberof hbb.RegisterPkResponse
         * @instance
         */
        RegisterPkResponse.prototype.result = 0;

        /**
         * RegisterPkResponse keep_alive.
         * @member {number} keep_alive
         * @memberof hbb.RegisterPkResponse
         * @instance
         */
        RegisterPkResponse.prototype.keep_alive = 0;

        /**
         * Encodes the specified RegisterPkResponse message. Does not implicitly {@link hbb.RegisterPkResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.RegisterPkResponse
         * @static
         * @param {hbb.IRegisterPkResponse} message RegisterPkResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RegisterPkResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.result != null && Object.hasOwnProperty.call(message, "result"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.result);
            if (message.keep_alive != null && Object.hasOwnProperty.call(message, "keep_alive"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.keep_alive);
            return writer;
        };

        /**
         * Decodes a RegisterPkResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.RegisterPkResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.RegisterPkResponse} RegisterPkResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RegisterPkResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.RegisterPkResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.result = reader.int32();
                        break;
                    }
                case 2: {
                        message.keep_alive = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for RegisterPkResponse
         * @function getTypeUrl
         * @memberof hbb.RegisterPkResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RegisterPkResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.RegisterPkResponse";
        };

        /**
         * Result enum.
         * @name hbb.RegisterPkResponse.Result
         * @enum {number}
         * @property {number} OK=0 OK value
         * @property {number} UUID_MISMATCH=2 UUID_MISMATCH value
         * @property {number} ID_EXISTS=3 ID_EXISTS value
         * @property {number} TOO_FREQUENT=4 TOO_FREQUENT value
         * @property {number} INVALID_ID_FORMAT=5 INVALID_ID_FORMAT value
         * @property {number} NOT_SUPPORT=6 NOT_SUPPORT value
         * @property {number} SERVER_ERROR=7 SERVER_ERROR value
         * @property {number} NOT_DEPLOYED=8 NOT_DEPLOYED value
         */
        RegisterPkResponse.Result = (function() {
            const valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "OK"] = 0;
            values[valuesById[2] = "UUID_MISMATCH"] = 2;
            values[valuesById[3] = "ID_EXISTS"] = 3;
            values[valuesById[4] = "TOO_FREQUENT"] = 4;
            values[valuesById[5] = "INVALID_ID_FORMAT"] = 5;
            values[valuesById[6] = "NOT_SUPPORT"] = 6;
            values[valuesById[7] = "SERVER_ERROR"] = 7;
            values[valuesById[8] = "NOT_DEPLOYED"] = 8;
            return values;
        })();

        return RegisterPkResponse;
    })();

    hbb.PunchHoleResponse = (function() {

        /**
         * Properties of a PunchHoleResponse.
         * @memberof hbb
         * @interface IPunchHoleResponse
         * @property {Uint8Array|null} [socket_addr] PunchHoleResponse socket_addr
         * @property {Uint8Array|null} [pk] PunchHoleResponse pk
         * @property {hbb.PunchHoleResponse.Failure|null} [failure] PunchHoleResponse failure
         * @property {string|null} [relay_server] PunchHoleResponse relay_server
         * @property {hbb.NatType|null} [nat_type] PunchHoleResponse nat_type
         * @property {boolean|null} [is_local] PunchHoleResponse is_local
         * @property {string|null} [other_failure] PunchHoleResponse other_failure
         * @property {number|null} [feedback] PunchHoleResponse feedback
         * @property {boolean|null} [is_udp] PunchHoleResponse is_udp
         * @property {number|null} [upnp_port] PunchHoleResponse upnp_port
         * @property {Uint8Array|null} [socket_addr_v6] PunchHoleResponse socket_addr_v6
         * @property {string|null} [webrtc_sdp_answer] PunchHoleResponse webrtc_sdp_answer
         */

        /**
         * Constructs a new PunchHoleResponse.
         * @memberof hbb
         * @classdesc Represents a PunchHoleResponse.
         * @implements IPunchHoleResponse
         * @constructor
         * @param {hbb.IPunchHoleResponse=} [properties] Properties to set
         */
        function PunchHoleResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PunchHoleResponse socket_addr.
         * @member {Uint8Array} socket_addr
         * @memberof hbb.PunchHoleResponse
         * @instance
         */
        PunchHoleResponse.prototype.socket_addr = $util.newBuffer([]);

        /**
         * PunchHoleResponse pk.
         * @member {Uint8Array} pk
         * @memberof hbb.PunchHoleResponse
         * @instance
         */
        PunchHoleResponse.prototype.pk = $util.newBuffer([]);

        /**
         * PunchHoleResponse failure.
         * @member {hbb.PunchHoleResponse.Failure} failure
         * @memberof hbb.PunchHoleResponse
         * @instance
         */
        PunchHoleResponse.prototype.failure = 0;

        /**
         * PunchHoleResponse relay_server.
         * @member {string} relay_server
         * @memberof hbb.PunchHoleResponse
         * @instance
         */
        PunchHoleResponse.prototype.relay_server = "";

        /**
         * PunchHoleResponse nat_type.
         * @member {hbb.NatType|null|undefined} nat_type
         * @memberof hbb.PunchHoleResponse
         * @instance
         */
        PunchHoleResponse.prototype.nat_type = null;

        /**
         * PunchHoleResponse is_local.
         * @member {boolean|null|undefined} is_local
         * @memberof hbb.PunchHoleResponse
         * @instance
         */
        PunchHoleResponse.prototype.is_local = null;

        /**
         * PunchHoleResponse other_failure.
         * @member {string} other_failure
         * @memberof hbb.PunchHoleResponse
         * @instance
         */
        PunchHoleResponse.prototype.other_failure = "";

        /**
         * PunchHoleResponse feedback.
         * @member {number} feedback
         * @memberof hbb.PunchHoleResponse
         * @instance
         */
        PunchHoleResponse.prototype.feedback = 0;

        /**
         * PunchHoleResponse is_udp.
         * @member {boolean} is_udp
         * @memberof hbb.PunchHoleResponse
         * @instance
         */
        PunchHoleResponse.prototype.is_udp = false;

        /**
         * PunchHoleResponse upnp_port.
         * @member {number} upnp_port
         * @memberof hbb.PunchHoleResponse
         * @instance
         */
        PunchHoleResponse.prototype.upnp_port = 0;

        /**
         * PunchHoleResponse socket_addr_v6.
         * @member {Uint8Array} socket_addr_v6
         * @memberof hbb.PunchHoleResponse
         * @instance
         */
        PunchHoleResponse.prototype.socket_addr_v6 = $util.newBuffer([]);

        /**
         * PunchHoleResponse webrtc_sdp_answer.
         * @member {string} webrtc_sdp_answer
         * @memberof hbb.PunchHoleResponse
         * @instance
         */
        PunchHoleResponse.prototype.webrtc_sdp_answer = "";

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * PunchHoleResponse union.
         * @member {"nat_type"|"is_local"|undefined} union
         * @memberof hbb.PunchHoleResponse
         * @instance
         */
        Object.defineProperty(PunchHoleResponse.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["nat_type", "is_local"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified PunchHoleResponse message. Does not implicitly {@link hbb.PunchHoleResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.PunchHoleResponse
         * @static
         * @param {hbb.IPunchHoleResponse} message PunchHoleResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PunchHoleResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.socket_addr != null && Object.hasOwnProperty.call(message, "socket_addr"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.socket_addr);
            if (message.pk != null && Object.hasOwnProperty.call(message, "pk"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.pk);
            if (message.failure != null && Object.hasOwnProperty.call(message, "failure"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.failure);
            if (message.relay_server != null && Object.hasOwnProperty.call(message, "relay_server"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.relay_server);
            if (message.nat_type != null && Object.hasOwnProperty.call(message, "nat_type"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.nat_type);
            if (message.is_local != null && Object.hasOwnProperty.call(message, "is_local"))
                writer.uint32(/* id 6, wireType 0 =*/48).bool(message.is_local);
            if (message.other_failure != null && Object.hasOwnProperty.call(message, "other_failure"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.other_failure);
            if (message.feedback != null && Object.hasOwnProperty.call(message, "feedback"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.feedback);
            if (message.is_udp != null && Object.hasOwnProperty.call(message, "is_udp"))
                writer.uint32(/* id 9, wireType 0 =*/72).bool(message.is_udp);
            if (message.upnp_port != null && Object.hasOwnProperty.call(message, "upnp_port"))
                writer.uint32(/* id 10, wireType 0 =*/80).int32(message.upnp_port);
            if (message.socket_addr_v6 != null && Object.hasOwnProperty.call(message, "socket_addr_v6"))
                writer.uint32(/* id 11, wireType 2 =*/90).bytes(message.socket_addr_v6);
            if (message.webrtc_sdp_answer != null && Object.hasOwnProperty.call(message, "webrtc_sdp_answer"))
                writer.uint32(/* id 12, wireType 2 =*/98).string(message.webrtc_sdp_answer);
            return writer;
        };

        /**
         * Decodes a PunchHoleResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PunchHoleResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PunchHoleResponse} PunchHoleResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PunchHoleResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PunchHoleResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.socket_addr = reader.bytes();
                        break;
                    }
                case 2: {
                        message.pk = reader.bytes();
                        break;
                    }
                case 3: {
                        message.failure = reader.int32();
                        break;
                    }
                case 4: {
                        message.relay_server = reader.string();
                        break;
                    }
                case 5: {
                        message.nat_type = reader.int32();
                        break;
                    }
                case 6: {
                        message.is_local = reader.bool();
                        break;
                    }
                case 7: {
                        message.other_failure = reader.string();
                        break;
                    }
                case 8: {
                        message.feedback = reader.int32();
                        break;
                    }
                case 9: {
                        message.is_udp = reader.bool();
                        break;
                    }
                case 10: {
                        message.upnp_port = reader.int32();
                        break;
                    }
                case 11: {
                        message.socket_addr_v6 = reader.bytes();
                        break;
                    }
                case 12: {
                        message.webrtc_sdp_answer = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PunchHoleResponse
         * @function getTypeUrl
         * @memberof hbb.PunchHoleResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PunchHoleResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PunchHoleResponse";
        };

        /**
         * Failure enum.
         * @name hbb.PunchHoleResponse.Failure
         * @enum {number}
         * @property {number} ID_NOT_EXIST=0 ID_NOT_EXIST value
         * @property {number} OFFLINE=2 OFFLINE value
         * @property {number} LICENSE_MISMATCH=3 LICENSE_MISMATCH value
         * @property {number} LICENSE_OVERUSE=4 LICENSE_OVERUSE value
         */
        PunchHoleResponse.Failure = (function() {
            const valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "ID_NOT_EXIST"] = 0;
            values[valuesById[2] = "OFFLINE"] = 2;
            values[valuesById[3] = "LICENSE_MISMATCH"] = 3;
            values[valuesById[4] = "LICENSE_OVERUSE"] = 4;
            return values;
        })();

        return PunchHoleResponse;
    })();

    hbb.ConfigUpdate = (function() {

        /**
         * Properties of a ConfigUpdate.
         * @memberof hbb
         * @interface IConfigUpdate
         * @property {number|null} [serial] ConfigUpdate serial
         * @property {Array.<string>|null} [rendezvous_servers] ConfigUpdate rendezvous_servers
         */

        /**
         * Constructs a new ConfigUpdate.
         * @memberof hbb
         * @classdesc Represents a ConfigUpdate.
         * @implements IConfigUpdate
         * @constructor
         * @param {hbb.IConfigUpdate=} [properties] Properties to set
         */
        function ConfigUpdate(properties) {
            this.rendezvous_servers = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ConfigUpdate serial.
         * @member {number} serial
         * @memberof hbb.ConfigUpdate
         * @instance
         */
        ConfigUpdate.prototype.serial = 0;

        /**
         * ConfigUpdate rendezvous_servers.
         * @member {Array.<string>} rendezvous_servers
         * @memberof hbb.ConfigUpdate
         * @instance
         */
        ConfigUpdate.prototype.rendezvous_servers = $util.emptyArray;

        /**
         * Encodes the specified ConfigUpdate message. Does not implicitly {@link hbb.ConfigUpdate.verify|verify} messages.
         * @function encode
         * @memberof hbb.ConfigUpdate
         * @static
         * @param {hbb.IConfigUpdate} message ConfigUpdate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ConfigUpdate.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.serial != null && Object.hasOwnProperty.call(message, "serial"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.serial);
            if (message.rendezvous_servers != null && message.rendezvous_servers.length)
                for (let i = 0; i < message.rendezvous_servers.length; ++i)
                    writer.uint32(/* id 2, wireType 2 =*/18).string(message.rendezvous_servers[i]);
            return writer;
        };

        /**
         * Decodes a ConfigUpdate message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.ConfigUpdate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.ConfigUpdate} ConfigUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ConfigUpdate.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.ConfigUpdate();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.serial = reader.int32();
                        break;
                    }
                case 2: {
                        if (!(message.rendezvous_servers && message.rendezvous_servers.length))
                            message.rendezvous_servers = [];
                        message.rendezvous_servers.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for ConfigUpdate
         * @function getTypeUrl
         * @memberof hbb.ConfigUpdate
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ConfigUpdate.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.ConfigUpdate";
        };

        return ConfigUpdate;
    })();

    hbb.RequestRelay = (function() {

        /**
         * Properties of a RequestRelay.
         * @memberof hbb
         * @interface IRequestRelay
         * @property {string|null} [id] RequestRelay id
         * @property {string|null} [uuid] RequestRelay uuid
         * @property {Uint8Array|null} [socket_addr] RequestRelay socket_addr
         * @property {string|null} [relay_server] RequestRelay relay_server
         * @property {boolean|null} [secure] RequestRelay secure
         * @property {string|null} [licence_key] RequestRelay licence_key
         * @property {hbb.ConnType|null} [conn_type] RequestRelay conn_type
         * @property {string|null} [token] RequestRelay token
         * @property {hbb.IControlPermissions|null} [control_permissions] RequestRelay control_permissions
         * @property {hbb.IControlledContext|null} [controlled_context] RequestRelay controlled_context
         * @property {string|null} [switch_code] RequestRelay switch_code
         */

        /**
         * Constructs a new RequestRelay.
         * @memberof hbb
         * @classdesc Represents a RequestRelay.
         * @implements IRequestRelay
         * @constructor
         * @param {hbb.IRequestRelay=} [properties] Properties to set
         */
        function RequestRelay(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RequestRelay id.
         * @member {string} id
         * @memberof hbb.RequestRelay
         * @instance
         */
        RequestRelay.prototype.id = "";

        /**
         * RequestRelay uuid.
         * @member {string} uuid
         * @memberof hbb.RequestRelay
         * @instance
         */
        RequestRelay.prototype.uuid = "";

        /**
         * RequestRelay socket_addr.
         * @member {Uint8Array} socket_addr
         * @memberof hbb.RequestRelay
         * @instance
         */
        RequestRelay.prototype.socket_addr = $util.newBuffer([]);

        /**
         * RequestRelay relay_server.
         * @member {string} relay_server
         * @memberof hbb.RequestRelay
         * @instance
         */
        RequestRelay.prototype.relay_server = "";

        /**
         * RequestRelay secure.
         * @member {boolean} secure
         * @memberof hbb.RequestRelay
         * @instance
         */
        RequestRelay.prototype.secure = false;

        /**
         * RequestRelay licence_key.
         * @member {string} licence_key
         * @memberof hbb.RequestRelay
         * @instance
         */
        RequestRelay.prototype.licence_key = "";

        /**
         * RequestRelay conn_type.
         * @member {hbb.ConnType} conn_type
         * @memberof hbb.RequestRelay
         * @instance
         */
        RequestRelay.prototype.conn_type = 0;

        /**
         * RequestRelay token.
         * @member {string} token
         * @memberof hbb.RequestRelay
         * @instance
         */
        RequestRelay.prototype.token = "";

        /**
         * RequestRelay control_permissions.
         * @member {hbb.IControlPermissions|null|undefined} control_permissions
         * @memberof hbb.RequestRelay
         * @instance
         */
        RequestRelay.prototype.control_permissions = null;

        /**
         * RequestRelay controlled_context.
         * @member {hbb.IControlledContext|null|undefined} controlled_context
         * @memberof hbb.RequestRelay
         * @instance
         */
        RequestRelay.prototype.controlled_context = null;

        /**
         * RequestRelay switch_code.
         * @member {string} switch_code
         * @memberof hbb.RequestRelay
         * @instance
         */
        RequestRelay.prototype.switch_code = "";

        /**
         * Encodes the specified RequestRelay message. Does not implicitly {@link hbb.RequestRelay.verify|verify} messages.
         * @function encode
         * @memberof hbb.RequestRelay
         * @static
         * @param {hbb.IRequestRelay} message RequestRelay message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RequestRelay.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.uuid != null && Object.hasOwnProperty.call(message, "uuid"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.uuid);
            if (message.socket_addr != null && Object.hasOwnProperty.call(message, "socket_addr"))
                writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.socket_addr);
            if (message.relay_server != null && Object.hasOwnProperty.call(message, "relay_server"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.relay_server);
            if (message.secure != null && Object.hasOwnProperty.call(message, "secure"))
                writer.uint32(/* id 5, wireType 0 =*/40).bool(message.secure);
            if (message.licence_key != null && Object.hasOwnProperty.call(message, "licence_key"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.licence_key);
            if (message.conn_type != null && Object.hasOwnProperty.call(message, "conn_type"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.conn_type);
            if (message.token != null && Object.hasOwnProperty.call(message, "token"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.token);
            if (message.control_permissions != null && Object.hasOwnProperty.call(message, "control_permissions"))
                $root.hbb.ControlPermissions.encode(message.control_permissions, writer.uint32(/* id 9, wireType 2 =*/74).fork(), q + 1).ldelim();
            if (message.controlled_context != null && Object.hasOwnProperty.call(message, "controlled_context"))
                $root.hbb.ControlledContext.encode(message.controlled_context, writer.uint32(/* id 10, wireType 2 =*/82).fork(), q + 1).ldelim();
            if (message.switch_code != null && Object.hasOwnProperty.call(message, "switch_code"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.switch_code);
            return writer;
        };

        /**
         * Decodes a RequestRelay message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.RequestRelay
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.RequestRelay} RequestRelay
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RequestRelay.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.RequestRelay();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                case 2: {
                        message.uuid = reader.string();
                        break;
                    }
                case 3: {
                        message.socket_addr = reader.bytes();
                        break;
                    }
                case 4: {
                        message.relay_server = reader.string();
                        break;
                    }
                case 5: {
                        message.secure = reader.bool();
                        break;
                    }
                case 6: {
                        message.licence_key = reader.string();
                        break;
                    }
                case 7: {
                        message.conn_type = reader.int32();
                        break;
                    }
                case 8: {
                        message.token = reader.string();
                        break;
                    }
                case 9: {
                        message.control_permissions = $root.hbb.ControlPermissions.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 10: {
                        message.controlled_context = $root.hbb.ControlledContext.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 11: {
                        message.switch_code = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for RequestRelay
         * @function getTypeUrl
         * @memberof hbb.RequestRelay
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RequestRelay.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.RequestRelay";
        };

        return RequestRelay;
    })();

    hbb.RelayResponse = (function() {

        /**
         * Properties of a RelayResponse.
         * @memberof hbb
         * @interface IRelayResponse
         * @property {Uint8Array|null} [socket_addr] RelayResponse socket_addr
         * @property {string|null} [uuid] RelayResponse uuid
         * @property {string|null} [relay_server] RelayResponse relay_server
         * @property {string|null} [id] RelayResponse id
         * @property {Uint8Array|null} [pk] RelayResponse pk
         * @property {string|null} [refuse_reason] RelayResponse refuse_reason
         * @property {string|null} [version] RelayResponse version
         * @property {number|null} [feedback] RelayResponse feedback
         * @property {Uint8Array|null} [socket_addr_v6] RelayResponse socket_addr_v6
         * @property {number|null} [upnp_port] RelayResponse upnp_port
         * @property {string|null} [webrtc_sdp_answer] RelayResponse webrtc_sdp_answer
         */

        /**
         * Constructs a new RelayResponse.
         * @memberof hbb
         * @classdesc Represents a RelayResponse.
         * @implements IRelayResponse
         * @constructor
         * @param {hbb.IRelayResponse=} [properties] Properties to set
         */
        function RelayResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RelayResponse socket_addr.
         * @member {Uint8Array} socket_addr
         * @memberof hbb.RelayResponse
         * @instance
         */
        RelayResponse.prototype.socket_addr = $util.newBuffer([]);

        /**
         * RelayResponse uuid.
         * @member {string} uuid
         * @memberof hbb.RelayResponse
         * @instance
         */
        RelayResponse.prototype.uuid = "";

        /**
         * RelayResponse relay_server.
         * @member {string} relay_server
         * @memberof hbb.RelayResponse
         * @instance
         */
        RelayResponse.prototype.relay_server = "";

        /**
         * RelayResponse id.
         * @member {string|null|undefined} id
         * @memberof hbb.RelayResponse
         * @instance
         */
        RelayResponse.prototype.id = null;

        /**
         * RelayResponse pk.
         * @member {Uint8Array|null|undefined} pk
         * @memberof hbb.RelayResponse
         * @instance
         */
        RelayResponse.prototype.pk = null;

        /**
         * RelayResponse refuse_reason.
         * @member {string} refuse_reason
         * @memberof hbb.RelayResponse
         * @instance
         */
        RelayResponse.prototype.refuse_reason = "";

        /**
         * RelayResponse version.
         * @member {string} version
         * @memberof hbb.RelayResponse
         * @instance
         */
        RelayResponse.prototype.version = "";

        /**
         * RelayResponse feedback.
         * @member {number} feedback
         * @memberof hbb.RelayResponse
         * @instance
         */
        RelayResponse.prototype.feedback = 0;

        /**
         * RelayResponse socket_addr_v6.
         * @member {Uint8Array} socket_addr_v6
         * @memberof hbb.RelayResponse
         * @instance
         */
        RelayResponse.prototype.socket_addr_v6 = $util.newBuffer([]);

        /**
         * RelayResponse upnp_port.
         * @member {number} upnp_port
         * @memberof hbb.RelayResponse
         * @instance
         */
        RelayResponse.prototype.upnp_port = 0;

        /**
         * RelayResponse webrtc_sdp_answer.
         * @member {string} webrtc_sdp_answer
         * @memberof hbb.RelayResponse
         * @instance
         */
        RelayResponse.prototype.webrtc_sdp_answer = "";

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * RelayResponse union.
         * @member {"id"|"pk"|undefined} union
         * @memberof hbb.RelayResponse
         * @instance
         */
        Object.defineProperty(RelayResponse.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["id", "pk"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified RelayResponse message. Does not implicitly {@link hbb.RelayResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.RelayResponse
         * @static
         * @param {hbb.IRelayResponse} message RelayResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RelayResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.socket_addr != null && Object.hasOwnProperty.call(message, "socket_addr"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.socket_addr);
            if (message.uuid != null && Object.hasOwnProperty.call(message, "uuid"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.uuid);
            if (message.relay_server != null && Object.hasOwnProperty.call(message, "relay_server"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.relay_server);
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.id);
            if (message.pk != null && Object.hasOwnProperty.call(message, "pk"))
                writer.uint32(/* id 5, wireType 2 =*/42).bytes(message.pk);
            if (message.refuse_reason != null && Object.hasOwnProperty.call(message, "refuse_reason"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.refuse_reason);
            if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.version);
            if (message.feedback != null && Object.hasOwnProperty.call(message, "feedback"))
                writer.uint32(/* id 9, wireType 0 =*/72).int32(message.feedback);
            if (message.socket_addr_v6 != null && Object.hasOwnProperty.call(message, "socket_addr_v6"))
                writer.uint32(/* id 10, wireType 2 =*/82).bytes(message.socket_addr_v6);
            if (message.upnp_port != null && Object.hasOwnProperty.call(message, "upnp_port"))
                writer.uint32(/* id 11, wireType 0 =*/88).int32(message.upnp_port);
            if (message.webrtc_sdp_answer != null && Object.hasOwnProperty.call(message, "webrtc_sdp_answer"))
                writer.uint32(/* id 12, wireType 2 =*/98).string(message.webrtc_sdp_answer);
            return writer;
        };

        /**
         * Decodes a RelayResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.RelayResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.RelayResponse} RelayResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RelayResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.RelayResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.socket_addr = reader.bytes();
                        break;
                    }
                case 2: {
                        message.uuid = reader.string();
                        break;
                    }
                case 3: {
                        message.relay_server = reader.string();
                        break;
                    }
                case 4: {
                        message.id = reader.string();
                        break;
                    }
                case 5: {
                        message.pk = reader.bytes();
                        break;
                    }
                case 6: {
                        message.refuse_reason = reader.string();
                        break;
                    }
                case 7: {
                        message.version = reader.string();
                        break;
                    }
                case 9: {
                        message.feedback = reader.int32();
                        break;
                    }
                case 10: {
                        message.socket_addr_v6 = reader.bytes();
                        break;
                    }
                case 11: {
                        message.upnp_port = reader.int32();
                        break;
                    }
                case 12: {
                        message.webrtc_sdp_answer = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for RelayResponse
         * @function getTypeUrl
         * @memberof hbb.RelayResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RelayResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.RelayResponse";
        };

        return RelayResponse;
    })();

    hbb.SoftwareUpdate = (function() {

        /**
         * Properties of a SoftwareUpdate.
         * @memberof hbb
         * @interface ISoftwareUpdate
         * @property {string|null} [url] SoftwareUpdate url
         */

        /**
         * Constructs a new SoftwareUpdate.
         * @memberof hbb
         * @classdesc Represents a SoftwareUpdate.
         * @implements ISoftwareUpdate
         * @constructor
         * @param {hbb.ISoftwareUpdate=} [properties] Properties to set
         */
        function SoftwareUpdate(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SoftwareUpdate url.
         * @member {string} url
         * @memberof hbb.SoftwareUpdate
         * @instance
         */
        SoftwareUpdate.prototype.url = "";

        /**
         * Encodes the specified SoftwareUpdate message. Does not implicitly {@link hbb.SoftwareUpdate.verify|verify} messages.
         * @function encode
         * @memberof hbb.SoftwareUpdate
         * @static
         * @param {hbb.ISoftwareUpdate} message SoftwareUpdate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SoftwareUpdate.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.url != null && Object.hasOwnProperty.call(message, "url"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.url);
            return writer;
        };

        /**
         * Decodes a SoftwareUpdate message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.SoftwareUpdate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.SoftwareUpdate} SoftwareUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SoftwareUpdate.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.SoftwareUpdate();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.url = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for SoftwareUpdate
         * @function getTypeUrl
         * @memberof hbb.SoftwareUpdate
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SoftwareUpdate.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.SoftwareUpdate";
        };

        return SoftwareUpdate;
    })();

    hbb.FetchLocalAddr = (function() {

        /**
         * Properties of a FetchLocalAddr.
         * @memberof hbb
         * @interface IFetchLocalAddr
         * @property {Uint8Array|null} [socket_addr] FetchLocalAddr socket_addr
         * @property {string|null} [relay_server] FetchLocalAddr relay_server
         * @property {Uint8Array|null} [socket_addr_v6] FetchLocalAddr socket_addr_v6
         * @property {hbb.IControlPermissions|null} [control_permissions] FetchLocalAddr control_permissions
         * @property {hbb.IControlledContext|null} [controlled_context] FetchLocalAddr controlled_context
         */

        /**
         * Constructs a new FetchLocalAddr.
         * @memberof hbb
         * @classdesc Represents a FetchLocalAddr.
         * @implements IFetchLocalAddr
         * @constructor
         * @param {hbb.IFetchLocalAddr=} [properties] Properties to set
         */
        function FetchLocalAddr(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FetchLocalAddr socket_addr.
         * @member {Uint8Array} socket_addr
         * @memberof hbb.FetchLocalAddr
         * @instance
         */
        FetchLocalAddr.prototype.socket_addr = $util.newBuffer([]);

        /**
         * FetchLocalAddr relay_server.
         * @member {string} relay_server
         * @memberof hbb.FetchLocalAddr
         * @instance
         */
        FetchLocalAddr.prototype.relay_server = "";

        /**
         * FetchLocalAddr socket_addr_v6.
         * @member {Uint8Array} socket_addr_v6
         * @memberof hbb.FetchLocalAddr
         * @instance
         */
        FetchLocalAddr.prototype.socket_addr_v6 = $util.newBuffer([]);

        /**
         * FetchLocalAddr control_permissions.
         * @member {hbb.IControlPermissions|null|undefined} control_permissions
         * @memberof hbb.FetchLocalAddr
         * @instance
         */
        FetchLocalAddr.prototype.control_permissions = null;

        /**
         * FetchLocalAddr controlled_context.
         * @member {hbb.IControlledContext|null|undefined} controlled_context
         * @memberof hbb.FetchLocalAddr
         * @instance
         */
        FetchLocalAddr.prototype.controlled_context = null;

        /**
         * Encodes the specified FetchLocalAddr message. Does not implicitly {@link hbb.FetchLocalAddr.verify|verify} messages.
         * @function encode
         * @memberof hbb.FetchLocalAddr
         * @static
         * @param {hbb.IFetchLocalAddr} message FetchLocalAddr message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FetchLocalAddr.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.socket_addr != null && Object.hasOwnProperty.call(message, "socket_addr"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.socket_addr);
            if (message.relay_server != null && Object.hasOwnProperty.call(message, "relay_server"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.relay_server);
            if (message.socket_addr_v6 != null && Object.hasOwnProperty.call(message, "socket_addr_v6"))
                writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.socket_addr_v6);
            if (message.control_permissions != null && Object.hasOwnProperty.call(message, "control_permissions"))
                $root.hbb.ControlPermissions.encode(message.control_permissions, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
            if (message.controlled_context != null && Object.hasOwnProperty.call(message, "controlled_context"))
                $root.hbb.ControlledContext.encode(message.controlled_context, writer.uint32(/* id 5, wireType 2 =*/42).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a FetchLocalAddr message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.FetchLocalAddr
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.FetchLocalAddr} FetchLocalAddr
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FetchLocalAddr.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.FetchLocalAddr();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.socket_addr = reader.bytes();
                        break;
                    }
                case 2: {
                        message.relay_server = reader.string();
                        break;
                    }
                case 3: {
                        message.socket_addr_v6 = reader.bytes();
                        break;
                    }
                case 4: {
                        message.control_permissions = $root.hbb.ControlPermissions.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 5: {
                        message.controlled_context = $root.hbb.ControlledContext.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for FetchLocalAddr
         * @function getTypeUrl
         * @memberof hbb.FetchLocalAddr
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FetchLocalAddr.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.FetchLocalAddr";
        };

        return FetchLocalAddr;
    })();

    hbb.LocalAddr = (function() {

        /**
         * Properties of a LocalAddr.
         * @memberof hbb
         * @interface ILocalAddr
         * @property {Uint8Array|null} [socket_addr] LocalAddr socket_addr
         * @property {Uint8Array|null} [local_addr] LocalAddr local_addr
         * @property {string|null} [relay_server] LocalAddr relay_server
         * @property {string|null} [id] LocalAddr id
         * @property {string|null} [version] LocalAddr version
         * @property {Uint8Array|null} [socket_addr_v6] LocalAddr socket_addr_v6
         */

        /**
         * Constructs a new LocalAddr.
         * @memberof hbb
         * @classdesc Represents a LocalAddr.
         * @implements ILocalAddr
         * @constructor
         * @param {hbb.ILocalAddr=} [properties] Properties to set
         */
        function LocalAddr(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * LocalAddr socket_addr.
         * @member {Uint8Array} socket_addr
         * @memberof hbb.LocalAddr
         * @instance
         */
        LocalAddr.prototype.socket_addr = $util.newBuffer([]);

        /**
         * LocalAddr local_addr.
         * @member {Uint8Array} local_addr
         * @memberof hbb.LocalAddr
         * @instance
         */
        LocalAddr.prototype.local_addr = $util.newBuffer([]);

        /**
         * LocalAddr relay_server.
         * @member {string} relay_server
         * @memberof hbb.LocalAddr
         * @instance
         */
        LocalAddr.prototype.relay_server = "";

        /**
         * LocalAddr id.
         * @member {string} id
         * @memberof hbb.LocalAddr
         * @instance
         */
        LocalAddr.prototype.id = "";

        /**
         * LocalAddr version.
         * @member {string} version
         * @memberof hbb.LocalAddr
         * @instance
         */
        LocalAddr.prototype.version = "";

        /**
         * LocalAddr socket_addr_v6.
         * @member {Uint8Array} socket_addr_v6
         * @memberof hbb.LocalAddr
         * @instance
         */
        LocalAddr.prototype.socket_addr_v6 = $util.newBuffer([]);

        /**
         * Encodes the specified LocalAddr message. Does not implicitly {@link hbb.LocalAddr.verify|verify} messages.
         * @function encode
         * @memberof hbb.LocalAddr
         * @static
         * @param {hbb.ILocalAddr} message LocalAddr message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        LocalAddr.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.socket_addr != null && Object.hasOwnProperty.call(message, "socket_addr"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.socket_addr);
            if (message.local_addr != null && Object.hasOwnProperty.call(message, "local_addr"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.local_addr);
            if (message.relay_server != null && Object.hasOwnProperty.call(message, "relay_server"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.relay_server);
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.id);
            if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.version);
            if (message.socket_addr_v6 != null && Object.hasOwnProperty.call(message, "socket_addr_v6"))
                writer.uint32(/* id 6, wireType 2 =*/50).bytes(message.socket_addr_v6);
            return writer;
        };

        /**
         * Decodes a LocalAddr message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.LocalAddr
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.LocalAddr} LocalAddr
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        LocalAddr.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.LocalAddr();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.socket_addr = reader.bytes();
                        break;
                    }
                case 2: {
                        message.local_addr = reader.bytes();
                        break;
                    }
                case 3: {
                        message.relay_server = reader.string();
                        break;
                    }
                case 4: {
                        message.id = reader.string();
                        break;
                    }
                case 5: {
                        message.version = reader.string();
                        break;
                    }
                case 6: {
                        message.socket_addr_v6 = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for LocalAddr
         * @function getTypeUrl
         * @memberof hbb.LocalAddr
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        LocalAddr.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.LocalAddr";
        };

        return LocalAddr;
    })();

    hbb.PeerDiscovery = (function() {

        /**
         * Properties of a PeerDiscovery.
         * @memberof hbb
         * @interface IPeerDiscovery
         * @property {string|null} [cmd] PeerDiscovery cmd
         * @property {string|null} [mac] PeerDiscovery mac
         * @property {string|null} [id] PeerDiscovery id
         * @property {string|null} [username] PeerDiscovery username
         * @property {string|null} [hostname] PeerDiscovery hostname
         * @property {string|null} [platform] PeerDiscovery platform
         * @property {string|null} [misc] PeerDiscovery misc
         */

        /**
         * Constructs a new PeerDiscovery.
         * @memberof hbb
         * @classdesc Represents a PeerDiscovery.
         * @implements IPeerDiscovery
         * @constructor
         * @param {hbb.IPeerDiscovery=} [properties] Properties to set
         */
        function PeerDiscovery(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PeerDiscovery cmd.
         * @member {string} cmd
         * @memberof hbb.PeerDiscovery
         * @instance
         */
        PeerDiscovery.prototype.cmd = "";

        /**
         * PeerDiscovery mac.
         * @member {string} mac
         * @memberof hbb.PeerDiscovery
         * @instance
         */
        PeerDiscovery.prototype.mac = "";

        /**
         * PeerDiscovery id.
         * @member {string} id
         * @memberof hbb.PeerDiscovery
         * @instance
         */
        PeerDiscovery.prototype.id = "";

        /**
         * PeerDiscovery username.
         * @member {string} username
         * @memberof hbb.PeerDiscovery
         * @instance
         */
        PeerDiscovery.prototype.username = "";

        /**
         * PeerDiscovery hostname.
         * @member {string} hostname
         * @memberof hbb.PeerDiscovery
         * @instance
         */
        PeerDiscovery.prototype.hostname = "";

        /**
         * PeerDiscovery platform.
         * @member {string} platform
         * @memberof hbb.PeerDiscovery
         * @instance
         */
        PeerDiscovery.prototype.platform = "";

        /**
         * PeerDiscovery misc.
         * @member {string} misc
         * @memberof hbb.PeerDiscovery
         * @instance
         */
        PeerDiscovery.prototype.misc = "";

        /**
         * Encodes the specified PeerDiscovery message. Does not implicitly {@link hbb.PeerDiscovery.verify|verify} messages.
         * @function encode
         * @memberof hbb.PeerDiscovery
         * @static
         * @param {hbb.IPeerDiscovery} message PeerDiscovery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PeerDiscovery.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.cmd != null && Object.hasOwnProperty.call(message, "cmd"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.cmd);
            if (message.mac != null && Object.hasOwnProperty.call(message, "mac"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.mac);
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.id);
            if (message.username != null && Object.hasOwnProperty.call(message, "username"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.username);
            if (message.hostname != null && Object.hasOwnProperty.call(message, "hostname"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.hostname);
            if (message.platform != null && Object.hasOwnProperty.call(message, "platform"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.platform);
            if (message.misc != null && Object.hasOwnProperty.call(message, "misc"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.misc);
            return writer;
        };

        /**
         * Decodes a PeerDiscovery message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.PeerDiscovery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.PeerDiscovery} PeerDiscovery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PeerDiscovery.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.PeerDiscovery();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.cmd = reader.string();
                        break;
                    }
                case 2: {
                        message.mac = reader.string();
                        break;
                    }
                case 3: {
                        message.id = reader.string();
                        break;
                    }
                case 4: {
                        message.username = reader.string();
                        break;
                    }
                case 5: {
                        message.hostname = reader.string();
                        break;
                    }
                case 6: {
                        message.platform = reader.string();
                        break;
                    }
                case 7: {
                        message.misc = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for PeerDiscovery
         * @function getTypeUrl
         * @memberof hbb.PeerDiscovery
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PeerDiscovery.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.PeerDiscovery";
        };

        return PeerDiscovery;
    })();

    hbb.OnlineRequest = (function() {

        /**
         * Properties of an OnlineRequest.
         * @memberof hbb
         * @interface IOnlineRequest
         * @property {string|null} [id] OnlineRequest id
         * @property {Array.<string>|null} [peers] OnlineRequest peers
         */

        /**
         * Constructs a new OnlineRequest.
         * @memberof hbb
         * @classdesc Represents an OnlineRequest.
         * @implements IOnlineRequest
         * @constructor
         * @param {hbb.IOnlineRequest=} [properties] Properties to set
         */
        function OnlineRequest(properties) {
            this.peers = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * OnlineRequest id.
         * @member {string} id
         * @memberof hbb.OnlineRequest
         * @instance
         */
        OnlineRequest.prototype.id = "";

        /**
         * OnlineRequest peers.
         * @member {Array.<string>} peers
         * @memberof hbb.OnlineRequest
         * @instance
         */
        OnlineRequest.prototype.peers = $util.emptyArray;

        /**
         * Encodes the specified OnlineRequest message. Does not implicitly {@link hbb.OnlineRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.OnlineRequest
         * @static
         * @param {hbb.IOnlineRequest} message OnlineRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OnlineRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.peers != null && message.peers.length)
                for (let i = 0; i < message.peers.length; ++i)
                    writer.uint32(/* id 2, wireType 2 =*/18).string(message.peers[i]);
            return writer;
        };

        /**
         * Decodes an OnlineRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.OnlineRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.OnlineRequest} OnlineRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OnlineRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.OnlineRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                case 2: {
                        if (!(message.peers && message.peers.length))
                            message.peers = [];
                        message.peers.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for OnlineRequest
         * @function getTypeUrl
         * @memberof hbb.OnlineRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        OnlineRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.OnlineRequest";
        };

        return OnlineRequest;
    })();

    hbb.OnlineResponse = (function() {

        /**
         * Properties of an OnlineResponse.
         * @memberof hbb
         * @interface IOnlineResponse
         * @property {Uint8Array|null} [states] OnlineResponse states
         */

        /**
         * Constructs a new OnlineResponse.
         * @memberof hbb
         * @classdesc Represents an OnlineResponse.
         * @implements IOnlineResponse
         * @constructor
         * @param {hbb.IOnlineResponse=} [properties] Properties to set
         */
        function OnlineResponse(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * OnlineResponse states.
         * @member {Uint8Array} states
         * @memberof hbb.OnlineResponse
         * @instance
         */
        OnlineResponse.prototype.states = $util.newBuffer([]);

        /**
         * Encodes the specified OnlineResponse message. Does not implicitly {@link hbb.OnlineResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.OnlineResponse
         * @static
         * @param {hbb.IOnlineResponse} message OnlineResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OnlineResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.states != null && Object.hasOwnProperty.call(message, "states"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.states);
            return writer;
        };

        /**
         * Decodes an OnlineResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.OnlineResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.OnlineResponse} OnlineResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OnlineResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.OnlineResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.states = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for OnlineResponse
         * @function getTypeUrl
         * @memberof hbb.OnlineResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        OnlineResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.OnlineResponse";
        };

        return OnlineResponse;
    })();

    hbb.KeyExchange = (function() {

        /**
         * Properties of a KeyExchange.
         * @memberof hbb
         * @interface IKeyExchange
         * @property {Array.<Uint8Array>|null} [keys] KeyExchange keys
         * @property {number|null} [version] KeyExchange version
         * @property {Uint8Array|null} [signed_params] KeyExchange signed_params
         */

        /**
         * Constructs a new KeyExchange.
         * @memberof hbb
         * @classdesc Represents a KeyExchange.
         * @implements IKeyExchange
         * @constructor
         * @param {hbb.IKeyExchange=} [properties] Properties to set
         */
        function KeyExchange(properties) {
            this.keys = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * KeyExchange keys.
         * @member {Array.<Uint8Array>} keys
         * @memberof hbb.KeyExchange
         * @instance
         */
        KeyExchange.prototype.keys = $util.emptyArray;

        /**
         * KeyExchange version.
         * @member {number} version
         * @memberof hbb.KeyExchange
         * @instance
         */
        KeyExchange.prototype.version = 0;

        /**
         * KeyExchange signed_params.
         * @member {Uint8Array} signed_params
         * @memberof hbb.KeyExchange
         * @instance
         */
        KeyExchange.prototype.signed_params = $util.newBuffer([]);

        /**
         * Encodes the specified KeyExchange message. Does not implicitly {@link hbb.KeyExchange.verify|verify} messages.
         * @function encode
         * @memberof hbb.KeyExchange
         * @static
         * @param {hbb.IKeyExchange} message KeyExchange message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        KeyExchange.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.keys != null && message.keys.length)
                for (let i = 0; i < message.keys.length; ++i)
                    writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.keys[i]);
            if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.version);
            if (message.signed_params != null && Object.hasOwnProperty.call(message, "signed_params"))
                writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.signed_params);
            return writer;
        };

        /**
         * Decodes a KeyExchange message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.KeyExchange
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.KeyExchange} KeyExchange
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        KeyExchange.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.KeyExchange();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        if (!(message.keys && message.keys.length))
                            message.keys = [];
                        message.keys.push(reader.bytes());
                        break;
                    }
                case 2: {
                        message.version = reader.uint32();
                        break;
                    }
                case 3: {
                        message.signed_params = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for KeyExchange
         * @function getTypeUrl
         * @memberof hbb.KeyExchange
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        KeyExchange.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.KeyExchange";
        };

        return KeyExchange;
    })();

    hbb.KxParams = (function() {

        /**
         * Properties of a KxParams.
         * @memberof hbb
         * @interface IKxParams
         * @property {Uint8Array|null} [pk] KxParams pk
         * @property {number|null} [version] KxParams version
         */

        /**
         * Constructs a new KxParams.
         * @memberof hbb
         * @classdesc Represents a KxParams.
         * @implements IKxParams
         * @constructor
         * @param {hbb.IKxParams=} [properties] Properties to set
         */
        function KxParams(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * KxParams pk.
         * @member {Uint8Array} pk
         * @memberof hbb.KxParams
         * @instance
         */
        KxParams.prototype.pk = $util.newBuffer([]);

        /**
         * KxParams version.
         * @member {number} version
         * @memberof hbb.KxParams
         * @instance
         */
        KxParams.prototype.version = 0;

        /**
         * Encodes the specified KxParams message. Does not implicitly {@link hbb.KxParams.verify|verify} messages.
         * @function encode
         * @memberof hbb.KxParams
         * @static
         * @param {hbb.IKxParams} message KxParams message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        KxParams.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.pk != null && Object.hasOwnProperty.call(message, "pk"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.pk);
            if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.version);
            return writer;
        };

        /**
         * Decodes a KxParams message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.KxParams
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.KxParams} KxParams
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        KxParams.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.KxParams();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.pk = reader.bytes();
                        break;
                    }
                case 2: {
                        message.version = reader.uint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for KxParams
         * @function getTypeUrl
         * @memberof hbb.KxParams
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        KxParams.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.KxParams";
        };

        return KxParams;
    })();

    hbb.HealthCheck = (function() {

        /**
         * Properties of a HealthCheck.
         * @memberof hbb
         * @interface IHealthCheck
         * @property {string|null} [token] HealthCheck token
         */

        /**
         * Constructs a new HealthCheck.
         * @memberof hbb
         * @classdesc Represents a HealthCheck.
         * @implements IHealthCheck
         * @constructor
         * @param {hbb.IHealthCheck=} [properties] Properties to set
         */
        function HealthCheck(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HealthCheck token.
         * @member {string} token
         * @memberof hbb.HealthCheck
         * @instance
         */
        HealthCheck.prototype.token = "";

        /**
         * Encodes the specified HealthCheck message. Does not implicitly {@link hbb.HealthCheck.verify|verify} messages.
         * @function encode
         * @memberof hbb.HealthCheck
         * @static
         * @param {hbb.IHealthCheck} message HealthCheck message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HealthCheck.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.token != null && Object.hasOwnProperty.call(message, "token"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.token);
            return writer;
        };

        /**
         * Decodes a HealthCheck message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.HealthCheck
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.HealthCheck} HealthCheck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HealthCheck.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.HealthCheck();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.token = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for HealthCheck
         * @function getTypeUrl
         * @memberof hbb.HealthCheck
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        HealthCheck.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.HealthCheck";
        };

        return HealthCheck;
    })();

    hbb.HeaderEntry = (function() {

        /**
         * Properties of a HeaderEntry.
         * @memberof hbb
         * @interface IHeaderEntry
         * @property {string|null} [name] HeaderEntry name
         * @property {string|null} [value] HeaderEntry value
         */

        /**
         * Constructs a new HeaderEntry.
         * @memberof hbb
         * @classdesc Represents a HeaderEntry.
         * @implements IHeaderEntry
         * @constructor
         * @param {hbb.IHeaderEntry=} [properties] Properties to set
         */
        function HeaderEntry(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HeaderEntry name.
         * @member {string} name
         * @memberof hbb.HeaderEntry
         * @instance
         */
        HeaderEntry.prototype.name = "";

        /**
         * HeaderEntry value.
         * @member {string} value
         * @memberof hbb.HeaderEntry
         * @instance
         */
        HeaderEntry.prototype.value = "";

        /**
         * Encodes the specified HeaderEntry message. Does not implicitly {@link hbb.HeaderEntry.verify|verify} messages.
         * @function encode
         * @memberof hbb.HeaderEntry
         * @static
         * @param {hbb.IHeaderEntry} message HeaderEntry message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HeaderEntry.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
            if (message.value != null && Object.hasOwnProperty.call(message, "value"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.value);
            return writer;
        };

        /**
         * Decodes a HeaderEntry message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.HeaderEntry
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.HeaderEntry} HeaderEntry
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HeaderEntry.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.HeaderEntry();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.name = reader.string();
                        break;
                    }
                case 2: {
                        message.value = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for HeaderEntry
         * @function getTypeUrl
         * @memberof hbb.HeaderEntry
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        HeaderEntry.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.HeaderEntry";
        };

        return HeaderEntry;
    })();

    hbb.HttpProxyRequest = (function() {

        /**
         * Properties of a HttpProxyRequest.
         * @memberof hbb
         * @interface IHttpProxyRequest
         * @property {string|null} [method] HttpProxyRequest method
         * @property {string|null} [path] HttpProxyRequest path
         * @property {Array.<hbb.IHeaderEntry>|null} [headers] HttpProxyRequest headers
         * @property {Uint8Array|null} [body] HttpProxyRequest body
         */

        /**
         * Constructs a new HttpProxyRequest.
         * @memberof hbb
         * @classdesc Represents a HttpProxyRequest.
         * @implements IHttpProxyRequest
         * @constructor
         * @param {hbb.IHttpProxyRequest=} [properties] Properties to set
         */
        function HttpProxyRequest(properties) {
            this.headers = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HttpProxyRequest method.
         * @member {string} method
         * @memberof hbb.HttpProxyRequest
         * @instance
         */
        HttpProxyRequest.prototype.method = "";

        /**
         * HttpProxyRequest path.
         * @member {string} path
         * @memberof hbb.HttpProxyRequest
         * @instance
         */
        HttpProxyRequest.prototype.path = "";

        /**
         * HttpProxyRequest headers.
         * @member {Array.<hbb.IHeaderEntry>} headers
         * @memberof hbb.HttpProxyRequest
         * @instance
         */
        HttpProxyRequest.prototype.headers = $util.emptyArray;

        /**
         * HttpProxyRequest body.
         * @member {Uint8Array} body
         * @memberof hbb.HttpProxyRequest
         * @instance
         */
        HttpProxyRequest.prototype.body = $util.newBuffer([]);

        /**
         * Encodes the specified HttpProxyRequest message. Does not implicitly {@link hbb.HttpProxyRequest.verify|verify} messages.
         * @function encode
         * @memberof hbb.HttpProxyRequest
         * @static
         * @param {hbb.IHttpProxyRequest} message HttpProxyRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HttpProxyRequest.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.method != null && Object.hasOwnProperty.call(message, "method"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.method);
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.path);
            if (message.headers != null && message.headers.length)
                for (let i = 0; i < message.headers.length; ++i)
                    $root.hbb.HeaderEntry.encode(message.headers[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
            if (message.body != null && Object.hasOwnProperty.call(message, "body"))
                writer.uint32(/* id 4, wireType 2 =*/34).bytes(message.body);
            return writer;
        };

        /**
         * Decodes a HttpProxyRequest message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.HttpProxyRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.HttpProxyRequest} HttpProxyRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HttpProxyRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.HttpProxyRequest();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.method = reader.string();
                        break;
                    }
                case 2: {
                        message.path = reader.string();
                        break;
                    }
                case 3: {
                        if (!(message.headers && message.headers.length))
                            message.headers = [];
                        message.headers.push($root.hbb.HeaderEntry.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 4: {
                        message.body = reader.bytes();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for HttpProxyRequest
         * @function getTypeUrl
         * @memberof hbb.HttpProxyRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        HttpProxyRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.HttpProxyRequest";
        };

        return HttpProxyRequest;
    })();

    hbb.HttpProxyResponse = (function() {

        /**
         * Properties of a HttpProxyResponse.
         * @memberof hbb
         * @interface IHttpProxyResponse
         * @property {number|null} [status] HttpProxyResponse status
         * @property {Array.<hbb.IHeaderEntry>|null} [headers] HttpProxyResponse headers
         * @property {Uint8Array|null} [body] HttpProxyResponse body
         * @property {string|null} [error] HttpProxyResponse error
         */

        /**
         * Constructs a new HttpProxyResponse.
         * @memberof hbb
         * @classdesc Represents a HttpProxyResponse.
         * @implements IHttpProxyResponse
         * @constructor
         * @param {hbb.IHttpProxyResponse=} [properties] Properties to set
         */
        function HttpProxyResponse(properties) {
            this.headers = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HttpProxyResponse status.
         * @member {number} status
         * @memberof hbb.HttpProxyResponse
         * @instance
         */
        HttpProxyResponse.prototype.status = 0;

        /**
         * HttpProxyResponse headers.
         * @member {Array.<hbb.IHeaderEntry>} headers
         * @memberof hbb.HttpProxyResponse
         * @instance
         */
        HttpProxyResponse.prototype.headers = $util.emptyArray;

        /**
         * HttpProxyResponse body.
         * @member {Uint8Array} body
         * @memberof hbb.HttpProxyResponse
         * @instance
         */
        HttpProxyResponse.prototype.body = $util.newBuffer([]);

        /**
         * HttpProxyResponse error.
         * @member {string} error
         * @memberof hbb.HttpProxyResponse
         * @instance
         */
        HttpProxyResponse.prototype.error = "";

        /**
         * Encodes the specified HttpProxyResponse message. Does not implicitly {@link hbb.HttpProxyResponse.verify|verify} messages.
         * @function encode
         * @memberof hbb.HttpProxyResponse
         * @static
         * @param {hbb.IHttpProxyResponse} message HttpProxyResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HttpProxyResponse.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.status);
            if (message.headers != null && message.headers.length)
                for (let i = 0; i < message.headers.length; ++i)
                    $root.hbb.HeaderEntry.encode(message.headers[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
            if (message.body != null && Object.hasOwnProperty.call(message, "body"))
                writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.body);
            if (message.error != null && Object.hasOwnProperty.call(message, "error"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.error);
            return writer;
        };

        /**
         * Decodes a HttpProxyResponse message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.HttpProxyResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.HttpProxyResponse} HttpProxyResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HttpProxyResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.HttpProxyResponse();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.status = reader.int32();
                        break;
                    }
                case 2: {
                        if (!(message.headers && message.headers.length))
                            message.headers = [];
                        message.headers.push($root.hbb.HeaderEntry.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 3: {
                        message.body = reader.bytes();
                        break;
                    }
                case 4: {
                        message.error = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for HttpProxyResponse
         * @function getTypeUrl
         * @memberof hbb.HttpProxyResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        HttpProxyResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.HttpProxyResponse";
        };

        return HttpProxyResponse;
    })();

    hbb.IceCandidate = (function() {

        /**
         * Properties of an IceCandidate.
         * @memberof hbb
         * @interface IIceCandidate
         * @property {string|null} [id] IceCandidate id
         * @property {Uint8Array|null} [socket_addr] IceCandidate socket_addr
         * @property {string|null} [session_key] IceCandidate session_key
         * @property {string|null} [candidate] IceCandidate candidate
         */

        /**
         * Constructs a new IceCandidate.
         * @memberof hbb
         * @classdesc Represents an IceCandidate.
         * @implements IIceCandidate
         * @constructor
         * @param {hbb.IIceCandidate=} [properties] Properties to set
         */
        function IceCandidate(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * IceCandidate id.
         * @member {string} id
         * @memberof hbb.IceCandidate
         * @instance
         */
        IceCandidate.prototype.id = "";

        /**
         * IceCandidate socket_addr.
         * @member {Uint8Array} socket_addr
         * @memberof hbb.IceCandidate
         * @instance
         */
        IceCandidate.prototype.socket_addr = $util.newBuffer([]);

        /**
         * IceCandidate session_key.
         * @member {string} session_key
         * @memberof hbb.IceCandidate
         * @instance
         */
        IceCandidate.prototype.session_key = "";

        /**
         * IceCandidate candidate.
         * @member {string} candidate
         * @memberof hbb.IceCandidate
         * @instance
         */
        IceCandidate.prototype.candidate = "";

        /**
         * Encodes the specified IceCandidate message. Does not implicitly {@link hbb.IceCandidate.verify|verify} messages.
         * @function encode
         * @memberof hbb.IceCandidate
         * @static
         * @param {hbb.IIceCandidate} message IceCandidate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        IceCandidate.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.socket_addr != null && Object.hasOwnProperty.call(message, "socket_addr"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.socket_addr);
            if (message.session_key != null && Object.hasOwnProperty.call(message, "session_key"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.session_key);
            if (message.candidate != null && Object.hasOwnProperty.call(message, "candidate"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.candidate);
            return writer;
        };

        /**
         * Decodes an IceCandidate message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.IceCandidate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.IceCandidate} IceCandidate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        IceCandidate.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.IceCandidate();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                case 2: {
                        message.socket_addr = reader.bytes();
                        break;
                    }
                case 3: {
                        message.session_key = reader.string();
                        break;
                    }
                case 4: {
                        message.candidate = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for IceCandidate
         * @function getTypeUrl
         * @memberof hbb.IceCandidate
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        IceCandidate.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.IceCandidate";
        };

        return IceCandidate;
    })();

    hbb.RendezvousMessage = (function() {

        /**
         * Properties of a RendezvousMessage.
         * @memberof hbb
         * @interface IRendezvousMessage
         * @property {hbb.IRegisterPeer|null} [register_peer] RendezvousMessage register_peer
         * @property {hbb.IRegisterPeerResponse|null} [register_peer_response] RendezvousMessage register_peer_response
         * @property {hbb.IPunchHoleRequest|null} [punch_hole_request] RendezvousMessage punch_hole_request
         * @property {hbb.IPunchHole|null} [punch_hole] RendezvousMessage punch_hole
         * @property {hbb.IPunchHoleSent|null} [punch_hole_sent] RendezvousMessage punch_hole_sent
         * @property {hbb.IPunchHoleResponse|null} [punch_hole_response] RendezvousMessage punch_hole_response
         * @property {hbb.IFetchLocalAddr|null} [fetch_local_addr] RendezvousMessage fetch_local_addr
         * @property {hbb.ILocalAddr|null} [local_addr] RendezvousMessage local_addr
         * @property {hbb.IConfigUpdate|null} [configure_update] RendezvousMessage configure_update
         * @property {hbb.IRegisterPk|null} [register_pk] RendezvousMessage register_pk
         * @property {hbb.IRegisterPkResponse|null} [register_pk_response] RendezvousMessage register_pk_response
         * @property {hbb.ISoftwareUpdate|null} [software_update] RendezvousMessage software_update
         * @property {hbb.IRequestRelay|null} [request_relay] RendezvousMessage request_relay
         * @property {hbb.IRelayResponse|null} [relay_response] RendezvousMessage relay_response
         * @property {hbb.ITestNatRequest|null} [test_nat_request] RendezvousMessage test_nat_request
         * @property {hbb.ITestNatResponse|null} [test_nat_response] RendezvousMessage test_nat_response
         * @property {hbb.IPeerDiscovery|null} [peer_discovery] RendezvousMessage peer_discovery
         * @property {hbb.IOnlineRequest|null} [online_request] RendezvousMessage online_request
         * @property {hbb.IOnlineResponse|null} [online_response] RendezvousMessage online_response
         * @property {hbb.IKeyExchange|null} [key_exchange] RendezvousMessage key_exchange
         * @property {hbb.IHealthCheck|null} [hc] RendezvousMessage hc
         * @property {hbb.IHttpProxyRequest|null} [http_proxy_request] RendezvousMessage http_proxy_request
         * @property {hbb.IHttpProxyResponse|null} [http_proxy_response] RendezvousMessage http_proxy_response
         * @property {hbb.IIceCandidate|null} [ice_candidate] RendezvousMessage ice_candidate
         */

        /**
         * Constructs a new RendezvousMessage.
         * @memberof hbb
         * @classdesc Represents a RendezvousMessage.
         * @implements IRendezvousMessage
         * @constructor
         * @param {hbb.IRendezvousMessage=} [properties] Properties to set
         */
        function RendezvousMessage(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RendezvousMessage register_peer.
         * @member {hbb.IRegisterPeer|null|undefined} register_peer
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.register_peer = null;

        /**
         * RendezvousMessage register_peer_response.
         * @member {hbb.IRegisterPeerResponse|null|undefined} register_peer_response
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.register_peer_response = null;

        /**
         * RendezvousMessage punch_hole_request.
         * @member {hbb.IPunchHoleRequest|null|undefined} punch_hole_request
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.punch_hole_request = null;

        /**
         * RendezvousMessage punch_hole.
         * @member {hbb.IPunchHole|null|undefined} punch_hole
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.punch_hole = null;

        /**
         * RendezvousMessage punch_hole_sent.
         * @member {hbb.IPunchHoleSent|null|undefined} punch_hole_sent
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.punch_hole_sent = null;

        /**
         * RendezvousMessage punch_hole_response.
         * @member {hbb.IPunchHoleResponse|null|undefined} punch_hole_response
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.punch_hole_response = null;

        /**
         * RendezvousMessage fetch_local_addr.
         * @member {hbb.IFetchLocalAddr|null|undefined} fetch_local_addr
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.fetch_local_addr = null;

        /**
         * RendezvousMessage local_addr.
         * @member {hbb.ILocalAddr|null|undefined} local_addr
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.local_addr = null;

        /**
         * RendezvousMessage configure_update.
         * @member {hbb.IConfigUpdate|null|undefined} configure_update
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.configure_update = null;

        /**
         * RendezvousMessage register_pk.
         * @member {hbb.IRegisterPk|null|undefined} register_pk
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.register_pk = null;

        /**
         * RendezvousMessage register_pk_response.
         * @member {hbb.IRegisterPkResponse|null|undefined} register_pk_response
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.register_pk_response = null;

        /**
         * RendezvousMessage software_update.
         * @member {hbb.ISoftwareUpdate|null|undefined} software_update
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.software_update = null;

        /**
         * RendezvousMessage request_relay.
         * @member {hbb.IRequestRelay|null|undefined} request_relay
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.request_relay = null;

        /**
         * RendezvousMessage relay_response.
         * @member {hbb.IRelayResponse|null|undefined} relay_response
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.relay_response = null;

        /**
         * RendezvousMessage test_nat_request.
         * @member {hbb.ITestNatRequest|null|undefined} test_nat_request
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.test_nat_request = null;

        /**
         * RendezvousMessage test_nat_response.
         * @member {hbb.ITestNatResponse|null|undefined} test_nat_response
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.test_nat_response = null;

        /**
         * RendezvousMessage peer_discovery.
         * @member {hbb.IPeerDiscovery|null|undefined} peer_discovery
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.peer_discovery = null;

        /**
         * RendezvousMessage online_request.
         * @member {hbb.IOnlineRequest|null|undefined} online_request
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.online_request = null;

        /**
         * RendezvousMessage online_response.
         * @member {hbb.IOnlineResponse|null|undefined} online_response
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.online_response = null;

        /**
         * RendezvousMessage key_exchange.
         * @member {hbb.IKeyExchange|null|undefined} key_exchange
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.key_exchange = null;

        /**
         * RendezvousMessage hc.
         * @member {hbb.IHealthCheck|null|undefined} hc
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.hc = null;

        /**
         * RendezvousMessage http_proxy_request.
         * @member {hbb.IHttpProxyRequest|null|undefined} http_proxy_request
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.http_proxy_request = null;

        /**
         * RendezvousMessage http_proxy_response.
         * @member {hbb.IHttpProxyResponse|null|undefined} http_proxy_response
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.http_proxy_response = null;

        /**
         * RendezvousMessage ice_candidate.
         * @member {hbb.IIceCandidate|null|undefined} ice_candidate
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        RendezvousMessage.prototype.ice_candidate = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * RendezvousMessage union.
         * @member {"register_peer"|"register_peer_response"|"punch_hole_request"|"punch_hole"|"punch_hole_sent"|"punch_hole_response"|"fetch_local_addr"|"local_addr"|"configure_update"|"register_pk"|"register_pk_response"|"software_update"|"request_relay"|"relay_response"|"test_nat_request"|"test_nat_response"|"peer_discovery"|"online_request"|"online_response"|"key_exchange"|"hc"|"http_proxy_request"|"http_proxy_response"|"ice_candidate"|undefined} union
         * @memberof hbb.RendezvousMessage
         * @instance
         */
        Object.defineProperty(RendezvousMessage.prototype, "union", {
            get: $util.oneOfGetter($oneOfFields = ["register_peer", "register_peer_response", "punch_hole_request", "punch_hole", "punch_hole_sent", "punch_hole_response", "fetch_local_addr", "local_addr", "configure_update", "register_pk", "register_pk_response", "software_update", "request_relay", "relay_response", "test_nat_request", "test_nat_response", "peer_discovery", "online_request", "online_response", "key_exchange", "hc", "http_proxy_request", "http_proxy_response", "ice_candidate"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Encodes the specified RendezvousMessage message. Does not implicitly {@link hbb.RendezvousMessage.verify|verify} messages.
         * @function encode
         * @memberof hbb.RendezvousMessage
         * @static
         * @param {hbb.IRendezvousMessage} message RendezvousMessage message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RendezvousMessage.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.register_peer != null && Object.hasOwnProperty.call(message, "register_peer"))
                $root.hbb.RegisterPeer.encode(message.register_peer, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
            if (message.register_peer_response != null && Object.hasOwnProperty.call(message, "register_peer_response"))
                $root.hbb.RegisterPeerResponse.encode(message.register_peer_response, writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
            if (message.punch_hole_request != null && Object.hasOwnProperty.call(message, "punch_hole_request"))
                $root.hbb.PunchHoleRequest.encode(message.punch_hole_request, writer.uint32(/* id 8, wireType 2 =*/66).fork(), q + 1).ldelim();
            if (message.punch_hole != null && Object.hasOwnProperty.call(message, "punch_hole"))
                $root.hbb.PunchHole.encode(message.punch_hole, writer.uint32(/* id 9, wireType 2 =*/74).fork(), q + 1).ldelim();
            if (message.punch_hole_sent != null && Object.hasOwnProperty.call(message, "punch_hole_sent"))
                $root.hbb.PunchHoleSent.encode(message.punch_hole_sent, writer.uint32(/* id 10, wireType 2 =*/82).fork(), q + 1).ldelim();
            if (message.punch_hole_response != null && Object.hasOwnProperty.call(message, "punch_hole_response"))
                $root.hbb.PunchHoleResponse.encode(message.punch_hole_response, writer.uint32(/* id 11, wireType 2 =*/90).fork(), q + 1).ldelim();
            if (message.fetch_local_addr != null && Object.hasOwnProperty.call(message, "fetch_local_addr"))
                $root.hbb.FetchLocalAddr.encode(message.fetch_local_addr, writer.uint32(/* id 12, wireType 2 =*/98).fork(), q + 1).ldelim();
            if (message.local_addr != null && Object.hasOwnProperty.call(message, "local_addr"))
                $root.hbb.LocalAddr.encode(message.local_addr, writer.uint32(/* id 13, wireType 2 =*/106).fork(), q + 1).ldelim();
            if (message.configure_update != null && Object.hasOwnProperty.call(message, "configure_update"))
                $root.hbb.ConfigUpdate.encode(message.configure_update, writer.uint32(/* id 14, wireType 2 =*/114).fork(), q + 1).ldelim();
            if (message.register_pk != null && Object.hasOwnProperty.call(message, "register_pk"))
                $root.hbb.RegisterPk.encode(message.register_pk, writer.uint32(/* id 15, wireType 2 =*/122).fork(), q + 1).ldelim();
            if (message.register_pk_response != null && Object.hasOwnProperty.call(message, "register_pk_response"))
                $root.hbb.RegisterPkResponse.encode(message.register_pk_response, writer.uint32(/* id 16, wireType 2 =*/130).fork(), q + 1).ldelim();
            if (message.software_update != null && Object.hasOwnProperty.call(message, "software_update"))
                $root.hbb.SoftwareUpdate.encode(message.software_update, writer.uint32(/* id 17, wireType 2 =*/138).fork(), q + 1).ldelim();
            if (message.request_relay != null && Object.hasOwnProperty.call(message, "request_relay"))
                $root.hbb.RequestRelay.encode(message.request_relay, writer.uint32(/* id 18, wireType 2 =*/146).fork(), q + 1).ldelim();
            if (message.relay_response != null && Object.hasOwnProperty.call(message, "relay_response"))
                $root.hbb.RelayResponse.encode(message.relay_response, writer.uint32(/* id 19, wireType 2 =*/154).fork(), q + 1).ldelim();
            if (message.test_nat_request != null && Object.hasOwnProperty.call(message, "test_nat_request"))
                $root.hbb.TestNatRequest.encode(message.test_nat_request, writer.uint32(/* id 20, wireType 2 =*/162).fork(), q + 1).ldelim();
            if (message.test_nat_response != null && Object.hasOwnProperty.call(message, "test_nat_response"))
                $root.hbb.TestNatResponse.encode(message.test_nat_response, writer.uint32(/* id 21, wireType 2 =*/170).fork(), q + 1).ldelim();
            if (message.peer_discovery != null && Object.hasOwnProperty.call(message, "peer_discovery"))
                $root.hbb.PeerDiscovery.encode(message.peer_discovery, writer.uint32(/* id 22, wireType 2 =*/178).fork(), q + 1).ldelim();
            if (message.online_request != null && Object.hasOwnProperty.call(message, "online_request"))
                $root.hbb.OnlineRequest.encode(message.online_request, writer.uint32(/* id 23, wireType 2 =*/186).fork(), q + 1).ldelim();
            if (message.online_response != null && Object.hasOwnProperty.call(message, "online_response"))
                $root.hbb.OnlineResponse.encode(message.online_response, writer.uint32(/* id 24, wireType 2 =*/194).fork(), q + 1).ldelim();
            if (message.key_exchange != null && Object.hasOwnProperty.call(message, "key_exchange"))
                $root.hbb.KeyExchange.encode(message.key_exchange, writer.uint32(/* id 25, wireType 2 =*/202).fork(), q + 1).ldelim();
            if (message.hc != null && Object.hasOwnProperty.call(message, "hc"))
                $root.hbb.HealthCheck.encode(message.hc, writer.uint32(/* id 26, wireType 2 =*/210).fork(), q + 1).ldelim();
            if (message.http_proxy_request != null && Object.hasOwnProperty.call(message, "http_proxy_request"))
                $root.hbb.HttpProxyRequest.encode(message.http_proxy_request, writer.uint32(/* id 27, wireType 2 =*/218).fork(), q + 1).ldelim();
            if (message.http_proxy_response != null && Object.hasOwnProperty.call(message, "http_proxy_response"))
                $root.hbb.HttpProxyResponse.encode(message.http_proxy_response, writer.uint32(/* id 28, wireType 2 =*/226).fork(), q + 1).ldelim();
            if (message.ice_candidate != null && Object.hasOwnProperty.call(message, "ice_candidate"))
                $root.hbb.IceCandidate.encode(message.ice_candidate, writer.uint32(/* id 29, wireType 2 =*/234).fork(), q + 1).ldelim();
            return writer;
        };

        /**
         * Decodes a RendezvousMessage message from the specified reader or buffer.
         * @function decode
         * @memberof hbb.RendezvousMessage
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {hbb.RendezvousMessage} RendezvousMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RendezvousMessage.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            let end, message;
            if (length === undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = new $root.hbb.RendezvousMessage();
            while (reader.pos < end) {
                let tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 6: {
                        message.register_peer = $root.hbb.RegisterPeer.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 7: {
                        message.register_peer_response = $root.hbb.RegisterPeerResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 8: {
                        message.punch_hole_request = $root.hbb.PunchHoleRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 9: {
                        message.punch_hole = $root.hbb.PunchHole.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 10: {
                        message.punch_hole_sent = $root.hbb.PunchHoleSent.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 11: {
                        message.punch_hole_response = $root.hbb.PunchHoleResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 12: {
                        message.fetch_local_addr = $root.hbb.FetchLocalAddr.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 13: {
                        message.local_addr = $root.hbb.LocalAddr.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 14: {
                        message.configure_update = $root.hbb.ConfigUpdate.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 15: {
                        message.register_pk = $root.hbb.RegisterPk.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 16: {
                        message.register_pk_response = $root.hbb.RegisterPkResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 17: {
                        message.software_update = $root.hbb.SoftwareUpdate.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 18: {
                        message.request_relay = $root.hbb.RequestRelay.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 19: {
                        message.relay_response = $root.hbb.RelayResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 20: {
                        message.test_nat_request = $root.hbb.TestNatRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 21: {
                        message.test_nat_response = $root.hbb.TestNatResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 22: {
                        message.peer_discovery = $root.hbb.PeerDiscovery.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 23: {
                        message.online_request = $root.hbb.OnlineRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 24: {
                        message.online_response = $root.hbb.OnlineResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 25: {
                        message.key_exchange = $root.hbb.KeyExchange.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 26: {
                        message.hc = $root.hbb.HealthCheck.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 27: {
                        message.http_proxy_request = $root.hbb.HttpProxyRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 28: {
                        message.http_proxy_response = $root.hbb.HttpProxyResponse.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 29: {
                        message.ice_candidate = $root.hbb.IceCandidate.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            if (length !== undefined) {
                if (reader.pos !== end)
                    throw RangeError("index out of range");
                reader.len = length;
            }
            return message;
        };

        /**
         * Gets the default type url for RendezvousMessage
         * @function getTypeUrl
         * @memberof hbb.RendezvousMessage
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RendezvousMessage.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/hbb.RendezvousMessage";
        };

        return RendezvousMessage;
    })();

    return hbb;
})();

export { $root as default };
