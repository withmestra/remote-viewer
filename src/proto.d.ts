import * as $protobuf from "protobufjs";
import Long = require("long");
/** Namespace hbb. */
export namespace hbb {

    /** Properties of an EncodedVideoFrame. */
    interface IEncodedVideoFrame {

        /** EncodedVideoFrame data */
        data?: (Uint8Array|null);

        /** EncodedVideoFrame key */
        key?: (boolean|null);

        /** EncodedVideoFrame pts */
        pts?: (number|null);
    }

    /** Represents an EncodedVideoFrame. */
    class EncodedVideoFrame implements IEncodedVideoFrame {

        /**
         * Constructs a new EncodedVideoFrame.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IEncodedVideoFrame);

        /** EncodedVideoFrame data. */
        public data: Uint8Array;

        /** EncodedVideoFrame key. */
        public key: boolean;

        /** EncodedVideoFrame pts. */
        public pts: number;

        /**
         * Encodes the specified EncodedVideoFrame message. Does not implicitly {@link hbb.EncodedVideoFrame.verify|verify} messages.
         * @param message EncodedVideoFrame message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IEncodedVideoFrame, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an EncodedVideoFrame message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns EncodedVideoFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.EncodedVideoFrame;

        /**
         * Gets the default type url for EncodedVideoFrame
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an EncodedVideoFrames. */
    interface IEncodedVideoFrames {

        /** EncodedVideoFrames frames */
        frames?: (hbb.IEncodedVideoFrame[]|null);
    }

    /** Represents an EncodedVideoFrames. */
    class EncodedVideoFrames implements IEncodedVideoFrames {

        /**
         * Constructs a new EncodedVideoFrames.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IEncodedVideoFrames);

        /** EncodedVideoFrames frames. */
        public frames: hbb.IEncodedVideoFrame[];

        /**
         * Encodes the specified EncodedVideoFrames message. Does not implicitly {@link hbb.EncodedVideoFrames.verify|verify} messages.
         * @param message EncodedVideoFrames message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IEncodedVideoFrames, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an EncodedVideoFrames message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns EncodedVideoFrames
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.EncodedVideoFrames;

        /**
         * Gets the default type url for EncodedVideoFrames
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a RGB. */
    interface IRGB {

        /** RGB compress */
        compress?: (boolean|null);
    }

    /** Represents a RGB. */
    class RGB implements IRGB {

        /**
         * Constructs a new RGB.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IRGB);

        /** RGB compress. */
        public compress: boolean;

        /**
         * Encodes the specified RGB message. Does not implicitly {@link hbb.RGB.verify|verify} messages.
         * @param message RGB message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IRGB, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RGB message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RGB
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.RGB;

        /**
         * Gets the default type url for RGB
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a YUV. */
    interface IYUV {

        /** YUV compress */
        compress?: (boolean|null);

        /** YUV stride */
        stride?: (number|null);
    }

    /** Represents a YUV. */
    class YUV implements IYUV {

        /**
         * Constructs a new YUV.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IYUV);

        /** YUV compress. */
        public compress: boolean;

        /** YUV stride. */
        public stride: number;

        /**
         * Encodes the specified YUV message. Does not implicitly {@link hbb.YUV.verify|verify} messages.
         * @param message YUV message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IYUV, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a YUV message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns YUV
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.YUV;

        /**
         * Gets the default type url for YUV
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Chroma enum. */
    enum Chroma {
        I420 = 0,
        I444 = 1
    }

    /** Properties of a VideoFrame. */
    interface IVideoFrame {

        /** VideoFrame vp9s */
        vp9s?: (hbb.IEncodedVideoFrames|null);

        /** VideoFrame rgb */
        rgb?: (hbb.IRGB|null);

        /** VideoFrame yuv */
        yuv?: (hbb.IYUV|null);

        /** VideoFrame h264s */
        h264s?: (hbb.IEncodedVideoFrames|null);

        /** VideoFrame h265s */
        h265s?: (hbb.IEncodedVideoFrames|null);

        /** VideoFrame vp8s */
        vp8s?: (hbb.IEncodedVideoFrames|null);

        /** VideoFrame av1s */
        av1s?: (hbb.IEncodedVideoFrames|null);

        /** VideoFrame display */
        display?: (number|null);
    }

    /** Represents a VideoFrame. */
    class VideoFrame implements IVideoFrame {

        /**
         * Constructs a new VideoFrame.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IVideoFrame);

        /** VideoFrame vp9s. */
        public vp9s?: (hbb.IEncodedVideoFrames|null);

        /** VideoFrame rgb. */
        public rgb?: (hbb.IRGB|null);

        /** VideoFrame yuv. */
        public yuv?: (hbb.IYUV|null);

        /** VideoFrame h264s. */
        public h264s?: (hbb.IEncodedVideoFrames|null);

        /** VideoFrame h265s. */
        public h265s?: (hbb.IEncodedVideoFrames|null);

        /** VideoFrame vp8s. */
        public vp8s?: (hbb.IEncodedVideoFrames|null);

        /** VideoFrame av1s. */
        public av1s?: (hbb.IEncodedVideoFrames|null);

        /** VideoFrame display. */
        public display: number;

        /** VideoFrame union. */
        public union?: ("vp9s"|"rgb"|"yuv"|"h264s"|"h265s"|"vp8s"|"av1s");

        /**
         * Encodes the specified VideoFrame message. Does not implicitly {@link hbb.VideoFrame.verify|verify} messages.
         * @param message VideoFrame message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IVideoFrame, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a VideoFrame message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns VideoFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.VideoFrame;

        /**
         * Gets the default type url for VideoFrame
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a DisplayInfo. */
    interface IDisplayInfo {

        /** DisplayInfo x */
        x?: (number|null);

        /** DisplayInfo y */
        y?: (number|null);

        /** DisplayInfo width */
        width?: (number|null);

        /** DisplayInfo height */
        height?: (number|null);

        /** DisplayInfo name */
        name?: (string|null);

        /** DisplayInfo online */
        online?: (boolean|null);

        /** DisplayInfo cursor_embedded */
        cursor_embedded?: (boolean|null);

        /** DisplayInfo original_resolution */
        original_resolution?: (hbb.IResolution|null);

        /** DisplayInfo scale */
        scale?: (number|null);
    }

    /** Represents a DisplayInfo. */
    class DisplayInfo implements IDisplayInfo {

        /**
         * Constructs a new DisplayInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IDisplayInfo);

        /** DisplayInfo x. */
        public x: number;

        /** DisplayInfo y. */
        public y: number;

        /** DisplayInfo width. */
        public width: number;

        /** DisplayInfo height. */
        public height: number;

        /** DisplayInfo name. */
        public name: string;

        /** DisplayInfo online. */
        public online: boolean;

        /** DisplayInfo cursor_embedded. */
        public cursor_embedded: boolean;

        /** DisplayInfo original_resolution. */
        public original_resolution?: (hbb.IResolution|null);

        /** DisplayInfo scale. */
        public scale: number;

        /**
         * Encodes the specified DisplayInfo message. Does not implicitly {@link hbb.DisplayInfo.verify|verify} messages.
         * @param message DisplayInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IDisplayInfo, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a DisplayInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DisplayInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.DisplayInfo;

        /**
         * Gets the default type url for DisplayInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PortForward. */
    interface IPortForward {

        /** PortForward host */
        host?: (string|null);

        /** PortForward port */
        port?: (number|null);

        /** PortForward multiplex */
        multiplex?: (boolean|null);
    }

    /** Represents a PortForward. */
    class PortForward implements IPortForward {

        /**
         * Constructs a new PortForward.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPortForward);

        /** PortForward host. */
        public host: string;

        /** PortForward port. */
        public port: number;

        /** PortForward multiplex. */
        public multiplex: boolean;

        /**
         * Encodes the specified PortForward message. Does not implicitly {@link hbb.PortForward.verify|verify} messages.
         * @param message PortForward message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPortForward, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PortForward message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PortForward
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PortForward;

        /**
         * Gets the default type url for PortForward
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileTransfer. */
    interface IFileTransfer {

        /** FileTransfer dir */
        dir?: (string|null);

        /** FileTransfer show_hidden */
        show_hidden?: (boolean|null);
    }

    /** Represents a FileTransfer. */
    class FileTransfer implements IFileTransfer {

        /**
         * Constructs a new FileTransfer.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileTransfer);

        /** FileTransfer dir. */
        public dir: string;

        /** FileTransfer show_hidden. */
        public show_hidden: boolean;

        /**
         * Encodes the specified FileTransfer message. Does not implicitly {@link hbb.FileTransfer.verify|verify} messages.
         * @param message FileTransfer message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileTransfer, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileTransfer message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileTransfer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileTransfer;

        /**
         * Gets the default type url for FileTransfer
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ViewCamera. */
    interface IViewCamera {
    }

    /** Represents a ViewCamera. */
    class ViewCamera implements IViewCamera {

        /**
         * Constructs a new ViewCamera.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IViewCamera);

        /**
         * Encodes the specified ViewCamera message. Does not implicitly {@link hbb.ViewCamera.verify|verify} messages.
         * @param message ViewCamera message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IViewCamera, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ViewCamera message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ViewCamera
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ViewCamera;

        /**
         * Gets the default type url for ViewCamera
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a OSLogin. */
    interface IOSLogin {

        /** OSLogin username */
        username?: (string|null);

        /** OSLogin password */
        password?: (string|null);
    }

    /** Represents a OSLogin. */
    class OSLogin implements IOSLogin {

        /**
         * Constructs a new OSLogin.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IOSLogin);

        /** OSLogin username. */
        public username: string;

        /** OSLogin password. */
        public password: string;

        /**
         * Encodes the specified OSLogin message. Does not implicitly {@link hbb.OSLogin.verify|verify} messages.
         * @param message OSLogin message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IOSLogin, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a OSLogin message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OSLogin
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.OSLogin;

        /**
         * Gets the default type url for OSLogin
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a LoginRequest. */
    interface ILoginRequest {

        /** LoginRequest username */
        username?: (string|null);

        /** LoginRequest password */
        password?: (Uint8Array|null);

        /** LoginRequest my_id */
        my_id?: (string|null);

        /** LoginRequest my_name */
        my_name?: (string|null);

        /** LoginRequest option */
        option?: (hbb.IOptionMessage|null);

        /** LoginRequest file_transfer */
        file_transfer?: (hbb.IFileTransfer|null);

        /** LoginRequest port_forward */
        port_forward?: (hbb.IPortForward|null);

        /** LoginRequest view_camera */
        view_camera?: (hbb.IViewCamera|null);

        /** LoginRequest terminal */
        terminal?: (hbb.ITerminal|null);

        /** LoginRequest video_ack_required */
        video_ack_required?: (boolean|null);

        /** LoginRequest session_id */
        session_id?: (number|null);

        /** LoginRequest version */
        version?: (string|null);

        /** LoginRequest os_login */
        os_login?: (hbb.IOSLogin|null);

        /** LoginRequest my_platform */
        my_platform?: (string|null);

        /** LoginRequest hwid */
        hwid?: (Uint8Array|null);

        /** LoginRequest avatar */
        avatar?: (string|null);

        /** LoginRequest trusted_device_v2_token */
        trusted_device_v2_token?: (Uint8Array|null);

        /** LoginRequest trusted_device_v2_supported */
        trusted_device_v2_supported?: (boolean|null);
    }

    /** Represents a LoginRequest. */
    class LoginRequest implements ILoginRequest {

        /**
         * Constructs a new LoginRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ILoginRequest);

        /** LoginRequest username. */
        public username: string;

        /** LoginRequest password. */
        public password: Uint8Array;

        /** LoginRequest my_id. */
        public my_id: string;

        /** LoginRequest my_name. */
        public my_name: string;

        /** LoginRequest option. */
        public option?: (hbb.IOptionMessage|null);

        /** LoginRequest file_transfer. */
        public file_transfer?: (hbb.IFileTransfer|null);

        /** LoginRequest port_forward. */
        public port_forward?: (hbb.IPortForward|null);

        /** LoginRequest view_camera. */
        public view_camera?: (hbb.IViewCamera|null);

        /** LoginRequest terminal. */
        public terminal?: (hbb.ITerminal|null);

        /** LoginRequest video_ack_required. */
        public video_ack_required: boolean;

        /** LoginRequest session_id. */
        public session_id: number;

        /** LoginRequest version. */
        public version: string;

        /** LoginRequest os_login. */
        public os_login?: (hbb.IOSLogin|null);

        /** LoginRequest my_platform. */
        public my_platform: string;

        /** LoginRequest hwid. */
        public hwid: Uint8Array;

        /** LoginRequest avatar. */
        public avatar: string;

        /** LoginRequest trusted_device_v2_token. */
        public trusted_device_v2_token: Uint8Array;

        /** LoginRequest trusted_device_v2_supported. */
        public trusted_device_v2_supported: boolean;

        /** LoginRequest union. */
        public union?: ("file_transfer"|"port_forward"|"view_camera"|"terminal");

        /**
         * Encodes the specified LoginRequest message. Does not implicitly {@link hbb.LoginRequest.verify|verify} messages.
         * @param message LoginRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ILoginRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a LoginRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns LoginRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.LoginRequest;

        /**
         * Gets the default type url for LoginRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a Terminal. */
    interface ITerminal {

        /** Terminal service_id */
        service_id?: (string|null);
    }

    /** Represents a Terminal. */
    class Terminal implements ITerminal {

        /**
         * Constructs a new Terminal.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITerminal);

        /** Terminal service_id. */
        public service_id: string;

        /**
         * Encodes the specified Terminal message. Does not implicitly {@link hbb.Terminal.verify|verify} messages.
         * @param message Terminal message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITerminal, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Terminal message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Terminal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.Terminal;

        /**
         * Gets the default type url for Terminal
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an Auth2FA. */
    interface IAuth2FA {

        /** Auth2FA code */
        code?: (string|null);

        /** Auth2FA hwid */
        hwid?: (Uint8Array|null);

        /** Auth2FA trust_this_device */
        trust_this_device?: (boolean|null);
    }

    /** Represents an Auth2FA. */
    class Auth2FA implements IAuth2FA {

        /**
         * Constructs a new Auth2FA.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IAuth2FA);

        /** Auth2FA code. */
        public code: string;

        /** Auth2FA hwid. */
        public hwid: Uint8Array;

        /** Auth2FA trust_this_device. */
        public trust_this_device: boolean;

        /**
         * Encodes the specified Auth2FA message. Does not implicitly {@link hbb.Auth2FA.verify|verify} messages.
         * @param message Auth2FA message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IAuth2FA, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an Auth2FA message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Auth2FA
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.Auth2FA;

        /**
         * Gets the default type url for Auth2FA
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ChatMessage. */
    interface IChatMessage {

        /** ChatMessage text */
        text?: (string|null);
    }

    /** Represents a ChatMessage. */
    class ChatMessage implements IChatMessage {

        /**
         * Constructs a new ChatMessage.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IChatMessage);

        /** ChatMessage text. */
        public text: string;

        /**
         * Encodes the specified ChatMessage message. Does not implicitly {@link hbb.ChatMessage.verify|verify} messages.
         * @param message ChatMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IChatMessage, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChatMessage message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ChatMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ChatMessage;

        /**
         * Gets the default type url for ChatMessage
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a Features. */
    interface IFeatures {

        /** Features privacy_mode */
        privacy_mode?: (boolean|null);

        /** Features terminal */
        terminal?: (boolean|null);

        /** Features port_forward_mux */
        port_forward_mux?: (boolean|null);
    }

    /** Represents a Features. */
    class Features implements IFeatures {

        /**
         * Constructs a new Features.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFeatures);

        /** Features privacy_mode. */
        public privacy_mode: boolean;

        /** Features terminal. */
        public terminal: boolean;

        /** Features port_forward_mux. */
        public port_forward_mux: boolean;

        /**
         * Encodes the specified Features message. Does not implicitly {@link hbb.Features.verify|verify} messages.
         * @param message Features message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFeatures, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Features message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Features
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.Features;

        /**
         * Gets the default type url for Features
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CodecAbility. */
    interface ICodecAbility {

        /** CodecAbility vp8 */
        vp8?: (boolean|null);

        /** CodecAbility vp9 */
        vp9?: (boolean|null);

        /** CodecAbility av1 */
        av1?: (boolean|null);

        /** CodecAbility h264 */
        h264?: (boolean|null);

        /** CodecAbility h265 */
        h265?: (boolean|null);
    }

    /** Represents a CodecAbility. */
    class CodecAbility implements ICodecAbility {

        /**
         * Constructs a new CodecAbility.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICodecAbility);

        /** CodecAbility vp8. */
        public vp8: boolean;

        /** CodecAbility vp9. */
        public vp9: boolean;

        /** CodecAbility av1. */
        public av1: boolean;

        /** CodecAbility h264. */
        public h264: boolean;

        /** CodecAbility h265. */
        public h265: boolean;

        /**
         * Encodes the specified CodecAbility message. Does not implicitly {@link hbb.CodecAbility.verify|verify} messages.
         * @param message CodecAbility message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICodecAbility, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CodecAbility message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CodecAbility
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CodecAbility;

        /**
         * Gets the default type url for CodecAbility
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SupportedEncoding. */
    interface ISupportedEncoding {

        /** SupportedEncoding h264 */
        h264?: (boolean|null);

        /** SupportedEncoding h265 */
        h265?: (boolean|null);

        /** SupportedEncoding vp8 */
        vp8?: (boolean|null);

        /** SupportedEncoding av1 */
        av1?: (boolean|null);

        /** SupportedEncoding i444 */
        i444?: (hbb.ICodecAbility|null);
    }

    /** Represents a SupportedEncoding. */
    class SupportedEncoding implements ISupportedEncoding {

        /**
         * Constructs a new SupportedEncoding.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ISupportedEncoding);

        /** SupportedEncoding h264. */
        public h264: boolean;

        /** SupportedEncoding h265. */
        public h265: boolean;

        /** SupportedEncoding vp8. */
        public vp8: boolean;

        /** SupportedEncoding av1. */
        public av1: boolean;

        /** SupportedEncoding i444. */
        public i444?: (hbb.ICodecAbility|null);

        /**
         * Encodes the specified SupportedEncoding message. Does not implicitly {@link hbb.SupportedEncoding.verify|verify} messages.
         * @param message SupportedEncoding message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ISupportedEncoding, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SupportedEncoding message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SupportedEncoding
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.SupportedEncoding;

        /**
         * Gets the default type url for SupportedEncoding
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PeerInfo. */
    interface IPeerInfo {

        /** PeerInfo username */
        username?: (string|null);

        /** PeerInfo hostname */
        hostname?: (string|null);

        /** PeerInfo platform */
        platform?: (string|null);

        /** PeerInfo displays */
        displays?: (hbb.IDisplayInfo[]|null);

        /** PeerInfo current_display */
        current_display?: (number|null);

        /** PeerInfo sas_enabled */
        sas_enabled?: (boolean|null);

        /** PeerInfo version */
        version?: (string|null);

        /** PeerInfo features */
        features?: (hbb.IFeatures|null);

        /** PeerInfo encoding */
        encoding?: (hbb.ISupportedEncoding|null);

        /** PeerInfo resolutions */
        resolutions?: (hbb.ISupportedResolutions|null);

        /** PeerInfo platform_additions */
        platform_additions?: (string|null);

        /** PeerInfo windows_sessions */
        windows_sessions?: (hbb.IWindowsSessions|null);
    }

    /** Represents a PeerInfo. */
    class PeerInfo implements IPeerInfo {

        /**
         * Constructs a new PeerInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPeerInfo);

        /** PeerInfo username. */
        public username: string;

        /** PeerInfo hostname. */
        public hostname: string;

        /** PeerInfo platform. */
        public platform: string;

        /** PeerInfo displays. */
        public displays: hbb.IDisplayInfo[];

        /** PeerInfo current_display. */
        public current_display: number;

        /** PeerInfo sas_enabled. */
        public sas_enabled: boolean;

        /** PeerInfo version. */
        public version: string;

        /** PeerInfo features. */
        public features?: (hbb.IFeatures|null);

        /** PeerInfo encoding. */
        public encoding?: (hbb.ISupportedEncoding|null);

        /** PeerInfo resolutions. */
        public resolutions?: (hbb.ISupportedResolutions|null);

        /** PeerInfo platform_additions. */
        public platform_additions: string;

        /** PeerInfo windows_sessions. */
        public windows_sessions?: (hbb.IWindowsSessions|null);

        /**
         * Encodes the specified PeerInfo message. Does not implicitly {@link hbb.PeerInfo.verify|verify} messages.
         * @param message PeerInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPeerInfo, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PeerInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PeerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PeerInfo;

        /**
         * Gets the default type url for PeerInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a WindowsSession. */
    interface IWindowsSession {

        /** WindowsSession sid */
        sid?: (number|null);

        /** WindowsSession name */
        name?: (string|null);
    }

    /** Represents a WindowsSession. */
    class WindowsSession implements IWindowsSession {

        /**
         * Constructs a new WindowsSession.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IWindowsSession);

        /** WindowsSession sid. */
        public sid: number;

        /** WindowsSession name. */
        public name: string;

        /**
         * Encodes the specified WindowsSession message. Does not implicitly {@link hbb.WindowsSession.verify|verify} messages.
         * @param message WindowsSession message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IWindowsSession, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a WindowsSession message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns WindowsSession
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.WindowsSession;

        /**
         * Gets the default type url for WindowsSession
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a LoginResponse. */
    interface ILoginResponse {

        /** LoginResponse error */
        error?: (string|null);

        /** LoginResponse peer_info */
        peer_info?: (hbb.IPeerInfo|null);

        /** LoginResponse enable_trusted_devices */
        enable_trusted_devices?: (boolean|null);

        /** LoginResponse trusted_device_v2_supported */
        trusted_device_v2_supported?: (boolean|null);

        /** LoginResponse trusted_device_v2_token */
        trusted_device_v2_token?: (Uint8Array|null);
    }

    /** Represents a LoginResponse. */
    class LoginResponse implements ILoginResponse {

        /**
         * Constructs a new LoginResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ILoginResponse);

        /** LoginResponse error. */
        public error?: (string|null);

        /** LoginResponse peer_info. */
        public peer_info?: (hbb.IPeerInfo|null);

        /** LoginResponse enable_trusted_devices. */
        public enable_trusted_devices: boolean;

        /** LoginResponse trusted_device_v2_supported. */
        public trusted_device_v2_supported: boolean;

        /** LoginResponse trusted_device_v2_token. */
        public trusted_device_v2_token: Uint8Array;

        /** LoginResponse union. */
        public union?: ("error"|"peer_info");

        /**
         * Encodes the specified LoginResponse message. Does not implicitly {@link hbb.LoginResponse.verify|verify} messages.
         * @param message LoginResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ILoginResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a LoginResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns LoginResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.LoginResponse;

        /**
         * Gets the default type url for LoginResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TouchScaleUpdate. */
    interface ITouchScaleUpdate {

        /** TouchScaleUpdate scale */
        scale?: (number|null);
    }

    /** Represents a TouchScaleUpdate. */
    class TouchScaleUpdate implements ITouchScaleUpdate {

        /**
         * Constructs a new TouchScaleUpdate.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITouchScaleUpdate);

        /** TouchScaleUpdate scale. */
        public scale: number;

        /**
         * Encodes the specified TouchScaleUpdate message. Does not implicitly {@link hbb.TouchScaleUpdate.verify|verify} messages.
         * @param message TouchScaleUpdate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITouchScaleUpdate, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TouchScaleUpdate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TouchScaleUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TouchScaleUpdate;

        /**
         * Gets the default type url for TouchScaleUpdate
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TouchPanStart. */
    interface ITouchPanStart {

        /** TouchPanStart x */
        x?: (number|null);

        /** TouchPanStart y */
        y?: (number|null);
    }

    /** Represents a TouchPanStart. */
    class TouchPanStart implements ITouchPanStart {

        /**
         * Constructs a new TouchPanStart.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITouchPanStart);

        /** TouchPanStart x. */
        public x: number;

        /** TouchPanStart y. */
        public y: number;

        /**
         * Encodes the specified TouchPanStart message. Does not implicitly {@link hbb.TouchPanStart.verify|verify} messages.
         * @param message TouchPanStart message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITouchPanStart, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TouchPanStart message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TouchPanStart
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TouchPanStart;

        /**
         * Gets the default type url for TouchPanStart
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TouchPanUpdate. */
    interface ITouchPanUpdate {

        /** TouchPanUpdate x */
        x?: (number|null);

        /** TouchPanUpdate y */
        y?: (number|null);
    }

    /** Represents a TouchPanUpdate. */
    class TouchPanUpdate implements ITouchPanUpdate {

        /**
         * Constructs a new TouchPanUpdate.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITouchPanUpdate);

        /** TouchPanUpdate x. */
        public x: number;

        /** TouchPanUpdate y. */
        public y: number;

        /**
         * Encodes the specified TouchPanUpdate message. Does not implicitly {@link hbb.TouchPanUpdate.verify|verify} messages.
         * @param message TouchPanUpdate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITouchPanUpdate, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TouchPanUpdate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TouchPanUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TouchPanUpdate;

        /**
         * Gets the default type url for TouchPanUpdate
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TouchPanEnd. */
    interface ITouchPanEnd {

        /** TouchPanEnd x */
        x?: (number|null);

        /** TouchPanEnd y */
        y?: (number|null);
    }

    /** Represents a TouchPanEnd. */
    class TouchPanEnd implements ITouchPanEnd {

        /**
         * Constructs a new TouchPanEnd.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITouchPanEnd);

        /** TouchPanEnd x. */
        public x: number;

        /** TouchPanEnd y. */
        public y: number;

        /**
         * Encodes the specified TouchPanEnd message. Does not implicitly {@link hbb.TouchPanEnd.verify|verify} messages.
         * @param message TouchPanEnd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITouchPanEnd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TouchPanEnd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TouchPanEnd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TouchPanEnd;

        /**
         * Gets the default type url for TouchPanEnd
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TouchEvent. */
    interface ITouchEvent {

        /** TouchEvent scale_update */
        scale_update?: (hbb.ITouchScaleUpdate|null);

        /** TouchEvent pan_start */
        pan_start?: (hbb.ITouchPanStart|null);

        /** TouchEvent pan_update */
        pan_update?: (hbb.ITouchPanUpdate|null);

        /** TouchEvent pan_end */
        pan_end?: (hbb.ITouchPanEnd|null);
    }

    /** Represents a TouchEvent. */
    class TouchEvent implements ITouchEvent {

        /**
         * Constructs a new TouchEvent.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITouchEvent);

        /** TouchEvent scale_update. */
        public scale_update?: (hbb.ITouchScaleUpdate|null);

        /** TouchEvent pan_start. */
        public pan_start?: (hbb.ITouchPanStart|null);

        /** TouchEvent pan_update. */
        public pan_update?: (hbb.ITouchPanUpdate|null);

        /** TouchEvent pan_end. */
        public pan_end?: (hbb.ITouchPanEnd|null);

        /** TouchEvent union. */
        public union?: ("scale_update"|"pan_start"|"pan_update"|"pan_end");

        /**
         * Encodes the specified TouchEvent message. Does not implicitly {@link hbb.TouchEvent.verify|verify} messages.
         * @param message TouchEvent message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITouchEvent, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TouchEvent message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TouchEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TouchEvent;

        /**
         * Gets the default type url for TouchEvent
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PointerDeviceEvent. */
    interface IPointerDeviceEvent {

        /** PointerDeviceEvent touch_event */
        touch_event?: (hbb.ITouchEvent|null);

        /** PointerDeviceEvent modifiers */
        modifiers?: (hbb.ControlKey[]|null);
    }

    /** Represents a PointerDeviceEvent. */
    class PointerDeviceEvent implements IPointerDeviceEvent {

        /**
         * Constructs a new PointerDeviceEvent.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPointerDeviceEvent);

        /** PointerDeviceEvent touch_event. */
        public touch_event?: (hbb.ITouchEvent|null);

        /** PointerDeviceEvent modifiers. */
        public modifiers: hbb.ControlKey[];

        /** PointerDeviceEvent union. */
        public union?: "touch_event";

        /**
         * Encodes the specified PointerDeviceEvent message. Does not implicitly {@link hbb.PointerDeviceEvent.verify|verify} messages.
         * @param message PointerDeviceEvent message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPointerDeviceEvent, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PointerDeviceEvent message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PointerDeviceEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PointerDeviceEvent;

        /**
         * Gets the default type url for PointerDeviceEvent
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MouseEvent. */
    interface IMouseEvent {

        /** MouseEvent mask */
        mask?: (number|null);

        /** MouseEvent x */
        x?: (number|null);

        /** MouseEvent y */
        y?: (number|null);

        /** MouseEvent modifiers */
        modifiers?: (hbb.ControlKey[]|null);
    }

    /** Represents a MouseEvent. */
    class MouseEvent implements IMouseEvent {

        /**
         * Constructs a new MouseEvent.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IMouseEvent);

        /** MouseEvent mask. */
        public mask: number;

        /** MouseEvent x. */
        public x: number;

        /** MouseEvent y. */
        public y: number;

        /** MouseEvent modifiers. */
        public modifiers: hbb.ControlKey[];

        /**
         * Encodes the specified MouseEvent message. Does not implicitly {@link hbb.MouseEvent.verify|verify} messages.
         * @param message MouseEvent message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IMouseEvent, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MouseEvent message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MouseEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.MouseEvent;

        /**
         * Gets the default type url for MouseEvent
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** KeyboardMode enum. */
    enum KeyboardMode {
        Legacy = 0,
        Map = 1,
        Translate = 2,
        Auto = 3
    }

    /** ControlKey enum. */
    enum ControlKey {
        Unknown = 0,
        Alt = 1,
        Backspace = 2,
        CapsLock = 3,
        Control = 4,
        Delete = 5,
        DownArrow = 6,
        End = 7,
        Escape = 8,
        F1 = 9,
        F10 = 10,
        F11 = 11,
        F12 = 12,
        F2 = 13,
        F3 = 14,
        F4 = 15,
        F5 = 16,
        F6 = 17,
        F7 = 18,
        F8 = 19,
        F9 = 20,
        Home = 21,
        LeftArrow = 22,
        Meta = 23,
        Option = 24,
        PageDown = 25,
        PageUp = 26,
        Return = 27,
        RightArrow = 28,
        Shift = 29,
        Space = 30,
        Tab = 31,
        UpArrow = 32,
        Numpad0 = 33,
        Numpad1 = 34,
        Numpad2 = 35,
        Numpad3 = 36,
        Numpad4 = 37,
        Numpad5 = 38,
        Numpad6 = 39,
        Numpad7 = 40,
        Numpad8 = 41,
        Numpad9 = 42,
        Cancel = 43,
        Clear = 44,
        Menu = 45,
        Pause = 46,
        Kana = 47,
        Hangul = 48,
        Junja = 49,
        Final = 50,
        Hanja = 51,
        Kanji = 52,
        Convert = 53,
        Select = 54,
        Print = 55,
        Execute = 56,
        Snapshot = 57,
        Insert = 58,
        Help = 59,
        Sleep = 60,
        Separator = 61,
        Scroll = 62,
        NumLock = 63,
        RWin = 64,
        Apps = 65,
        Multiply = 66,
        Add = 67,
        Subtract = 68,
        Decimal = 69,
        Divide = 70,
        Equals = 71,
        NumpadEnter = 72,
        RShift = 73,
        RControl = 74,
        RAlt = 75,
        VolumeMute = 76,
        VolumeUp = 77,
        VolumeDown = 78,
        Power = 79,
        CtrlAltDel = 100,
        LockScreen = 101
    }

    /** Properties of a KeyEvent. */
    interface IKeyEvent {

        /** KeyEvent down */
        down?: (boolean|null);

        /** KeyEvent press */
        press?: (boolean|null);

        /** KeyEvent control_key */
        control_key?: (hbb.ControlKey|null);

        /** KeyEvent chr */
        chr?: (number|null);

        /** KeyEvent unicode */
        unicode?: (number|null);

        /** KeyEvent seq */
        seq?: (string|null);

        /** KeyEvent win2win_hotkey */
        win2win_hotkey?: (number|null);

        /** KeyEvent modifiers */
        modifiers?: (hbb.ControlKey[]|null);

        /** KeyEvent mode */
        mode?: (hbb.KeyboardMode|null);
    }

    /** Represents a KeyEvent. */
    class KeyEvent implements IKeyEvent {

        /**
         * Constructs a new KeyEvent.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IKeyEvent);

        /** KeyEvent down. */
        public down: boolean;

        /** KeyEvent press. */
        public press: boolean;

        /** KeyEvent control_key. */
        public control_key?: (hbb.ControlKey|null);

        /** KeyEvent chr. */
        public chr?: (number|null);

        /** KeyEvent unicode. */
        public unicode?: (number|null);

        /** KeyEvent seq. */
        public seq?: (string|null);

        /** KeyEvent win2win_hotkey. */
        public win2win_hotkey?: (number|null);

        /** KeyEvent modifiers. */
        public modifiers: hbb.ControlKey[];

        /** KeyEvent mode. */
        public mode: hbb.KeyboardMode;

        /** KeyEvent union. */
        public union?: ("control_key"|"chr"|"unicode"|"seq"|"win2win_hotkey");

        /**
         * Encodes the specified KeyEvent message. Does not implicitly {@link hbb.KeyEvent.verify|verify} messages.
         * @param message KeyEvent message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IKeyEvent, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a KeyEvent message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns KeyEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.KeyEvent;

        /**
         * Gets the default type url for KeyEvent
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CursorData. */
    interface ICursorData {

        /** CursorData id */
        id?: (number|null);

        /** CursorData hotx */
        hotx?: (number|null);

        /** CursorData hoty */
        hoty?: (number|null);

        /** CursorData width */
        width?: (number|null);

        /** CursorData height */
        height?: (number|null);

        /** CursorData colors */
        colors?: (Uint8Array|null);
    }

    /** Represents a CursorData. */
    class CursorData implements ICursorData {

        /**
         * Constructs a new CursorData.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICursorData);

        /** CursorData id. */
        public id: number;

        /** CursorData hotx. */
        public hotx: number;

        /** CursorData hoty. */
        public hoty: number;

        /** CursorData width. */
        public width: number;

        /** CursorData height. */
        public height: number;

        /** CursorData colors. */
        public colors: Uint8Array;

        /**
         * Encodes the specified CursorData message. Does not implicitly {@link hbb.CursorData.verify|verify} messages.
         * @param message CursorData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICursorData, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CursorData message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CursorData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CursorData;

        /**
         * Gets the default type url for CursorData
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CursorPosition. */
    interface ICursorPosition {

        /** CursorPosition x */
        x?: (number|null);

        /** CursorPosition y */
        y?: (number|null);
    }

    /** Represents a CursorPosition. */
    class CursorPosition implements ICursorPosition {

        /**
         * Constructs a new CursorPosition.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICursorPosition);

        /** CursorPosition x. */
        public x: number;

        /** CursorPosition y. */
        public y: number;

        /**
         * Encodes the specified CursorPosition message. Does not implicitly {@link hbb.CursorPosition.verify|verify} messages.
         * @param message CursorPosition message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICursorPosition, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CursorPosition message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CursorPosition
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CursorPosition;

        /**
         * Gets the default type url for CursorPosition
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a Hash. */
    interface IHash {

        /** Hash salt */
        salt?: (string|null);

        /** Hash challenge */
        challenge?: (string|null);
    }

    /** Represents a Hash. */
    class Hash implements IHash {

        /**
         * Constructs a new Hash.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IHash);

        /** Hash salt. */
        public salt: string;

        /** Hash challenge. */
        public challenge: string;

        /**
         * Encodes the specified Hash message. Does not implicitly {@link hbb.Hash.verify|verify} messages.
         * @param message Hash message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IHash, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Hash message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Hash
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.Hash;

        /**
         * Gets the default type url for Hash
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** ClipboardFormat enum. */
    enum ClipboardFormat {
        Text = 0,
        Rtf = 1,
        Html = 2,
        ImageRgba = 21,
        ImagePng = 22,
        ImageSvg = 23,
        Special = 31
    }

    /** Properties of a Clipboard. */
    interface IClipboard {

        /** Clipboard compress */
        compress?: (boolean|null);

        /** Clipboard content */
        content?: (Uint8Array|null);

        /** Clipboard width */
        width?: (number|null);

        /** Clipboard height */
        height?: (number|null);

        /** Clipboard format */
        format?: (hbb.ClipboardFormat|null);

        /** Clipboard special_name */
        special_name?: (string|null);
    }

    /** Represents a Clipboard. */
    class Clipboard implements IClipboard {

        /**
         * Constructs a new Clipboard.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IClipboard);

        /** Clipboard compress. */
        public compress: boolean;

        /** Clipboard content. */
        public content: Uint8Array;

        /** Clipboard width. */
        public width: number;

        /** Clipboard height. */
        public height: number;

        /** Clipboard format. */
        public format: hbb.ClipboardFormat;

        /** Clipboard special_name. */
        public special_name: string;

        /**
         * Encodes the specified Clipboard message. Does not implicitly {@link hbb.Clipboard.verify|verify} messages.
         * @param message Clipboard message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IClipboard, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Clipboard message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Clipboard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.Clipboard;

        /**
         * Gets the default type url for Clipboard
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MultiClipboards. */
    interface IMultiClipboards {

        /** MultiClipboards clipboards */
        clipboards?: (hbb.IClipboard[]|null);
    }

    /** Represents a MultiClipboards. */
    class MultiClipboards implements IMultiClipboards {

        /**
         * Constructs a new MultiClipboards.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IMultiClipboards);

        /** MultiClipboards clipboards. */
        public clipboards: hbb.IClipboard[];

        /**
         * Encodes the specified MultiClipboards message. Does not implicitly {@link hbb.MultiClipboards.verify|verify} messages.
         * @param message MultiClipboards message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IMultiClipboards, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MultiClipboards message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MultiClipboards
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.MultiClipboards;

        /**
         * Gets the default type url for MultiClipboards
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** FileType enum. */
    enum FileType {
        Dir = 0,
        DirLink = 2,
        DirDrive = 3,
        File = 4,
        FileLink = 5
    }

    /** Properties of a FileEntry. */
    interface IFileEntry {

        /** FileEntry entry_type */
        entry_type?: (hbb.FileType|null);

        /** FileEntry name */
        name?: (string|null);

        /** FileEntry is_hidden */
        is_hidden?: (boolean|null);

        /** FileEntry size */
        size?: (number|null);

        /** FileEntry modified_time */
        modified_time?: (number|null);
    }

    /** Represents a FileEntry. */
    class FileEntry implements IFileEntry {

        /**
         * Constructs a new FileEntry.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileEntry);

        /** FileEntry entry_type. */
        public entry_type: hbb.FileType;

        /** FileEntry name. */
        public name: string;

        /** FileEntry is_hidden. */
        public is_hidden: boolean;

        /** FileEntry size. */
        public size: number;

        /** FileEntry modified_time. */
        public modified_time: number;

        /**
         * Encodes the specified FileEntry message. Does not implicitly {@link hbb.FileEntry.verify|verify} messages.
         * @param message FileEntry message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileEntry, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileEntry message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileEntry
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileEntry;

        /**
         * Gets the default type url for FileEntry
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileDirectory. */
    interface IFileDirectory {

        /** FileDirectory id */
        id?: (number|null);

        /** FileDirectory path */
        path?: (string|null);

        /** FileDirectory entries */
        entries?: (hbb.IFileEntry[]|null);
    }

    /** Represents a FileDirectory. */
    class FileDirectory implements IFileDirectory {

        /**
         * Constructs a new FileDirectory.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileDirectory);

        /** FileDirectory id. */
        public id: number;

        /** FileDirectory path. */
        public path: string;

        /** FileDirectory entries. */
        public entries: hbb.IFileEntry[];

        /**
         * Encodes the specified FileDirectory message. Does not implicitly {@link hbb.FileDirectory.verify|verify} messages.
         * @param message FileDirectory message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileDirectory, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileDirectory message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileDirectory
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileDirectory;

        /**
         * Gets the default type url for FileDirectory
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ReadDir. */
    interface IReadDir {

        /** ReadDir path */
        path?: (string|null);

        /** ReadDir include_hidden */
        include_hidden?: (boolean|null);
    }

    /** Represents a ReadDir. */
    class ReadDir implements IReadDir {

        /**
         * Constructs a new ReadDir.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IReadDir);

        /** ReadDir path. */
        public path: string;

        /** ReadDir include_hidden. */
        public include_hidden: boolean;

        /**
         * Encodes the specified ReadDir message. Does not implicitly {@link hbb.ReadDir.verify|verify} messages.
         * @param message ReadDir message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IReadDir, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ReadDir message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ReadDir
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ReadDir;

        /**
         * Gets the default type url for ReadDir
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ReadEmptyDirs. */
    interface IReadEmptyDirs {

        /** ReadEmptyDirs path */
        path?: (string|null);

        /** ReadEmptyDirs include_hidden */
        include_hidden?: (boolean|null);
    }

    /** Represents a ReadEmptyDirs. */
    class ReadEmptyDirs implements IReadEmptyDirs {

        /**
         * Constructs a new ReadEmptyDirs.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IReadEmptyDirs);

        /** ReadEmptyDirs path. */
        public path: string;

        /** ReadEmptyDirs include_hidden. */
        public include_hidden: boolean;

        /**
         * Encodes the specified ReadEmptyDirs message. Does not implicitly {@link hbb.ReadEmptyDirs.verify|verify} messages.
         * @param message ReadEmptyDirs message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IReadEmptyDirs, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ReadEmptyDirs message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ReadEmptyDirs
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ReadEmptyDirs;

        /**
         * Gets the default type url for ReadEmptyDirs
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ReadEmptyDirsResponse. */
    interface IReadEmptyDirsResponse {

        /** ReadEmptyDirsResponse path */
        path?: (string|null);

        /** ReadEmptyDirsResponse empty_dirs */
        empty_dirs?: (hbb.IFileDirectory[]|null);
    }

    /** Represents a ReadEmptyDirsResponse. */
    class ReadEmptyDirsResponse implements IReadEmptyDirsResponse {

        /**
         * Constructs a new ReadEmptyDirsResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IReadEmptyDirsResponse);

        /** ReadEmptyDirsResponse path. */
        public path: string;

        /** ReadEmptyDirsResponse empty_dirs. */
        public empty_dirs: hbb.IFileDirectory[];

        /**
         * Encodes the specified ReadEmptyDirsResponse message. Does not implicitly {@link hbb.ReadEmptyDirsResponse.verify|verify} messages.
         * @param message ReadEmptyDirsResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IReadEmptyDirsResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ReadEmptyDirsResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ReadEmptyDirsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ReadEmptyDirsResponse;

        /**
         * Gets the default type url for ReadEmptyDirsResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ReadAllFiles. */
    interface IReadAllFiles {

        /** ReadAllFiles id */
        id?: (number|null);

        /** ReadAllFiles path */
        path?: (string|null);

        /** ReadAllFiles include_hidden */
        include_hidden?: (boolean|null);
    }

    /** Represents a ReadAllFiles. */
    class ReadAllFiles implements IReadAllFiles {

        /**
         * Constructs a new ReadAllFiles.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IReadAllFiles);

        /** ReadAllFiles id. */
        public id: number;

        /** ReadAllFiles path. */
        public path: string;

        /** ReadAllFiles include_hidden. */
        public include_hidden: boolean;

        /**
         * Encodes the specified ReadAllFiles message. Does not implicitly {@link hbb.ReadAllFiles.verify|verify} messages.
         * @param message ReadAllFiles message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IReadAllFiles, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ReadAllFiles message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ReadAllFiles
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ReadAllFiles;

        /**
         * Gets the default type url for ReadAllFiles
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileRename. */
    interface IFileRename {

        /** FileRename id */
        id?: (number|null);

        /** FileRename path */
        path?: (string|null);

        /** FileRename new_name */
        new_name?: (string|null);
    }

    /** Represents a FileRename. */
    class FileRename implements IFileRename {

        /**
         * Constructs a new FileRename.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileRename);

        /** FileRename id. */
        public id: number;

        /** FileRename path. */
        public path: string;

        /** FileRename new_name. */
        public new_name: string;

        /**
         * Encodes the specified FileRename message. Does not implicitly {@link hbb.FileRename.verify|verify} messages.
         * @param message FileRename message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileRename, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileRename message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileRename
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileRename;

        /**
         * Gets the default type url for FileRename
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileAction. */
    interface IFileAction {

        /** FileAction read_dir */
        read_dir?: (hbb.IReadDir|null);

        /** FileAction send */
        send?: (hbb.IFileTransferSendRequest|null);

        /** FileAction receive */
        receive?: (hbb.IFileTransferReceiveRequest|null);

        /** FileAction create */
        create?: (hbb.IFileDirCreate|null);

        /** FileAction remove_dir */
        remove_dir?: (hbb.IFileRemoveDir|null);

        /** FileAction remove_file */
        remove_file?: (hbb.IFileRemoveFile|null);

        /** FileAction all_files */
        all_files?: (hbb.IReadAllFiles|null);

        /** FileAction cancel */
        cancel?: (hbb.IFileTransferCancel|null);

        /** FileAction send_confirm */
        send_confirm?: (hbb.IFileTransferSendConfirmRequest|null);

        /** FileAction rename */
        rename?: (hbb.IFileRename|null);

        /** FileAction read_empty_dirs */
        read_empty_dirs?: (hbb.IReadEmptyDirs|null);
    }

    /** Represents a FileAction. */
    class FileAction implements IFileAction {

        /**
         * Constructs a new FileAction.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileAction);

        /** FileAction read_dir. */
        public read_dir?: (hbb.IReadDir|null);

        /** FileAction send. */
        public send?: (hbb.IFileTransferSendRequest|null);

        /** FileAction receive. */
        public receive?: (hbb.IFileTransferReceiveRequest|null);

        /** FileAction create. */
        public create?: (hbb.IFileDirCreate|null);

        /** FileAction remove_dir. */
        public remove_dir?: (hbb.IFileRemoveDir|null);

        /** FileAction remove_file. */
        public remove_file?: (hbb.IFileRemoveFile|null);

        /** FileAction all_files. */
        public all_files?: (hbb.IReadAllFiles|null);

        /** FileAction cancel. */
        public cancel?: (hbb.IFileTransferCancel|null);

        /** FileAction send_confirm. */
        public send_confirm?: (hbb.IFileTransferSendConfirmRequest|null);

        /** FileAction rename. */
        public rename?: (hbb.IFileRename|null);

        /** FileAction read_empty_dirs. */
        public read_empty_dirs?: (hbb.IReadEmptyDirs|null);

        /** FileAction union. */
        public union?: ("read_dir"|"send"|"receive"|"create"|"remove_dir"|"remove_file"|"all_files"|"cancel"|"send_confirm"|"rename"|"read_empty_dirs");

        /**
         * Encodes the specified FileAction message. Does not implicitly {@link hbb.FileAction.verify|verify} messages.
         * @param message FileAction message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileAction, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileAction message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileAction
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileAction;

        /**
         * Gets the default type url for FileAction
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileTransferCancel. */
    interface IFileTransferCancel {

        /** FileTransferCancel id */
        id?: (number|null);
    }

    /** Represents a FileTransferCancel. */
    class FileTransferCancel implements IFileTransferCancel {

        /**
         * Constructs a new FileTransferCancel.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileTransferCancel);

        /** FileTransferCancel id. */
        public id: number;

        /**
         * Encodes the specified FileTransferCancel message. Does not implicitly {@link hbb.FileTransferCancel.verify|verify} messages.
         * @param message FileTransferCancel message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileTransferCancel, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileTransferCancel message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileTransferCancel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileTransferCancel;

        /**
         * Gets the default type url for FileTransferCancel
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileResponse. */
    interface IFileResponse {

        /** FileResponse dir */
        dir?: (hbb.IFileDirectory|null);

        /** FileResponse block */
        block?: (hbb.IFileTransferBlock|null);

        /** FileResponse error */
        error?: (hbb.IFileTransferError|null);

        /** FileResponse done */
        done?: (hbb.IFileTransferDone|null);

        /** FileResponse digest */
        digest?: (hbb.IFileTransferDigest|null);

        /** FileResponse empty_dirs */
        empty_dirs?: (hbb.IReadEmptyDirsResponse|null);
    }

    /** Represents a FileResponse. */
    class FileResponse implements IFileResponse {

        /**
         * Constructs a new FileResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileResponse);

        /** FileResponse dir. */
        public dir?: (hbb.IFileDirectory|null);

        /** FileResponse block. */
        public block?: (hbb.IFileTransferBlock|null);

        /** FileResponse error. */
        public error?: (hbb.IFileTransferError|null);

        /** FileResponse done. */
        public done?: (hbb.IFileTransferDone|null);

        /** FileResponse digest. */
        public digest?: (hbb.IFileTransferDigest|null);

        /** FileResponse empty_dirs. */
        public empty_dirs?: (hbb.IReadEmptyDirsResponse|null);

        /** FileResponse union. */
        public union?: ("dir"|"block"|"error"|"done"|"digest"|"empty_dirs");

        /**
         * Encodes the specified FileResponse message. Does not implicitly {@link hbb.FileResponse.verify|verify} messages.
         * @param message FileResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileResponse;

        /**
         * Gets the default type url for FileResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileTransferDigest. */
    interface IFileTransferDigest {

        /** FileTransferDigest id */
        id?: (number|null);

        /** FileTransferDigest file_num */
        file_num?: (number|null);

        /** FileTransferDigest last_modified */
        last_modified?: (number|null);

        /** FileTransferDigest file_size */
        file_size?: (number|null);

        /** FileTransferDigest is_upload */
        is_upload?: (boolean|null);

        /** FileTransferDigest is_identical */
        is_identical?: (boolean|null);

        /** FileTransferDigest transferred_size */
        transferred_size?: (number|null);

        /** FileTransferDigest is_resume */
        is_resume?: (boolean|null);
    }

    /** Represents a FileTransferDigest. */
    class FileTransferDigest implements IFileTransferDigest {

        /**
         * Constructs a new FileTransferDigest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileTransferDigest);

        /** FileTransferDigest id. */
        public id: number;

        /** FileTransferDigest file_num. */
        public file_num: number;

        /** FileTransferDigest last_modified. */
        public last_modified: number;

        /** FileTransferDigest file_size. */
        public file_size: number;

        /** FileTransferDigest is_upload. */
        public is_upload: boolean;

        /** FileTransferDigest is_identical. */
        public is_identical: boolean;

        /** FileTransferDigest transferred_size. */
        public transferred_size: number;

        /** FileTransferDigest is_resume. */
        public is_resume: boolean;

        /**
         * Encodes the specified FileTransferDigest message. Does not implicitly {@link hbb.FileTransferDigest.verify|verify} messages.
         * @param message FileTransferDigest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileTransferDigest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileTransferDigest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileTransferDigest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileTransferDigest;

        /**
         * Gets the default type url for FileTransferDigest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileTransferBlock. */
    interface IFileTransferBlock {

        /** FileTransferBlock id */
        id?: (number|null);

        /** FileTransferBlock file_num */
        file_num?: (number|null);

        /** FileTransferBlock data */
        data?: (Uint8Array|null);

        /** FileTransferBlock compressed */
        compressed?: (boolean|null);

        /** FileTransferBlock blk_id */
        blk_id?: (number|null);
    }

    /** Represents a FileTransferBlock. */
    class FileTransferBlock implements IFileTransferBlock {

        /**
         * Constructs a new FileTransferBlock.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileTransferBlock);

        /** FileTransferBlock id. */
        public id: number;

        /** FileTransferBlock file_num. */
        public file_num: number;

        /** FileTransferBlock data. */
        public data: Uint8Array;

        /** FileTransferBlock compressed. */
        public compressed: boolean;

        /** FileTransferBlock blk_id. */
        public blk_id: number;

        /**
         * Encodes the specified FileTransferBlock message. Does not implicitly {@link hbb.FileTransferBlock.verify|verify} messages.
         * @param message FileTransferBlock message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileTransferBlock, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileTransferBlock message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileTransferBlock
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileTransferBlock;

        /**
         * Gets the default type url for FileTransferBlock
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileTransferError. */
    interface IFileTransferError {

        /** FileTransferError id */
        id?: (number|null);

        /** FileTransferError error */
        error?: (string|null);

        /** FileTransferError file_num */
        file_num?: (number|null);
    }

    /** Represents a FileTransferError. */
    class FileTransferError implements IFileTransferError {

        /**
         * Constructs a new FileTransferError.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileTransferError);

        /** FileTransferError id. */
        public id: number;

        /** FileTransferError error. */
        public error: string;

        /** FileTransferError file_num. */
        public file_num: number;

        /**
         * Encodes the specified FileTransferError message. Does not implicitly {@link hbb.FileTransferError.verify|verify} messages.
         * @param message FileTransferError message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileTransferError, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileTransferError message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileTransferError
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileTransferError;

        /**
         * Gets the default type url for FileTransferError
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileTransferSendRequest. */
    interface IFileTransferSendRequest {

        /** FileTransferSendRequest id */
        id?: (number|null);

        /** FileTransferSendRequest path */
        path?: (string|null);

        /** FileTransferSendRequest include_hidden */
        include_hidden?: (boolean|null);

        /** FileTransferSendRequest file_num */
        file_num?: (number|null);

        /** FileTransferSendRequest file_type */
        file_type?: (hbb.FileTransferSendRequest.FileType|null);
    }

    /** Represents a FileTransferSendRequest. */
    class FileTransferSendRequest implements IFileTransferSendRequest {

        /**
         * Constructs a new FileTransferSendRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileTransferSendRequest);

        /** FileTransferSendRequest id. */
        public id: number;

        /** FileTransferSendRequest path. */
        public path: string;

        /** FileTransferSendRequest include_hidden. */
        public include_hidden: boolean;

        /** FileTransferSendRequest file_num. */
        public file_num: number;

        /** FileTransferSendRequest file_type. */
        public file_type: hbb.FileTransferSendRequest.FileType;

        /**
         * Encodes the specified FileTransferSendRequest message. Does not implicitly {@link hbb.FileTransferSendRequest.verify|verify} messages.
         * @param message FileTransferSendRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileTransferSendRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileTransferSendRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileTransferSendRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileTransferSendRequest;

        /**
         * Gets the default type url for FileTransferSendRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace FileTransferSendRequest {

        /** FileType enum. */
        enum FileType {
            Generic = 0,
            Printer = 1
        }
    }

    /** Properties of a FileTransferSendConfirmRequest. */
    interface IFileTransferSendConfirmRequest {

        /** FileTransferSendConfirmRequest id */
        id?: (number|null);

        /** FileTransferSendConfirmRequest file_num */
        file_num?: (number|null);

        /** FileTransferSendConfirmRequest skip */
        skip?: (boolean|null);

        /** FileTransferSendConfirmRequest offset_blk */
        offset_blk?: (number|null);
    }

    /** Represents a FileTransferSendConfirmRequest. */
    class FileTransferSendConfirmRequest implements IFileTransferSendConfirmRequest {

        /**
         * Constructs a new FileTransferSendConfirmRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileTransferSendConfirmRequest);

        /** FileTransferSendConfirmRequest id. */
        public id: number;

        /** FileTransferSendConfirmRequest file_num. */
        public file_num: number;

        /** FileTransferSendConfirmRequest skip. */
        public skip?: (boolean|null);

        /** FileTransferSendConfirmRequest offset_blk. */
        public offset_blk?: (number|null);

        /** FileTransferSendConfirmRequest union. */
        public union?: ("skip"|"offset_blk");

        /**
         * Encodes the specified FileTransferSendConfirmRequest message. Does not implicitly {@link hbb.FileTransferSendConfirmRequest.verify|verify} messages.
         * @param message FileTransferSendConfirmRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileTransferSendConfirmRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileTransferSendConfirmRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileTransferSendConfirmRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileTransferSendConfirmRequest;

        /**
         * Gets the default type url for FileTransferSendConfirmRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileTransferDone. */
    interface IFileTransferDone {

        /** FileTransferDone id */
        id?: (number|null);

        /** FileTransferDone file_num */
        file_num?: (number|null);
    }

    /** Represents a FileTransferDone. */
    class FileTransferDone implements IFileTransferDone {

        /**
         * Constructs a new FileTransferDone.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileTransferDone);

        /** FileTransferDone id. */
        public id: number;

        /** FileTransferDone file_num. */
        public file_num: number;

        /**
         * Encodes the specified FileTransferDone message. Does not implicitly {@link hbb.FileTransferDone.verify|verify} messages.
         * @param message FileTransferDone message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileTransferDone, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileTransferDone message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileTransferDone
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileTransferDone;

        /**
         * Gets the default type url for FileTransferDone
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileTransferReceiveRequest. */
    interface IFileTransferReceiveRequest {

        /** FileTransferReceiveRequest id */
        id?: (number|null);

        /** FileTransferReceiveRequest path */
        path?: (string|null);

        /** FileTransferReceiveRequest files */
        files?: (hbb.IFileEntry[]|null);

        /** FileTransferReceiveRequest file_num */
        file_num?: (number|null);

        /** FileTransferReceiveRequest total_size */
        total_size?: (number|null);
    }

    /** Represents a FileTransferReceiveRequest. */
    class FileTransferReceiveRequest implements IFileTransferReceiveRequest {

        /**
         * Constructs a new FileTransferReceiveRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileTransferReceiveRequest);

        /** FileTransferReceiveRequest id. */
        public id: number;

        /** FileTransferReceiveRequest path. */
        public path: string;

        /** FileTransferReceiveRequest files. */
        public files: hbb.IFileEntry[];

        /** FileTransferReceiveRequest file_num. */
        public file_num: number;

        /** FileTransferReceiveRequest total_size. */
        public total_size: number;

        /**
         * Encodes the specified FileTransferReceiveRequest message. Does not implicitly {@link hbb.FileTransferReceiveRequest.verify|verify} messages.
         * @param message FileTransferReceiveRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileTransferReceiveRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileTransferReceiveRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileTransferReceiveRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileTransferReceiveRequest;

        /**
         * Gets the default type url for FileTransferReceiveRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileRemoveDir. */
    interface IFileRemoveDir {

        /** FileRemoveDir id */
        id?: (number|null);

        /** FileRemoveDir path */
        path?: (string|null);

        /** FileRemoveDir recursive */
        recursive?: (boolean|null);
    }

    /** Represents a FileRemoveDir. */
    class FileRemoveDir implements IFileRemoveDir {

        /**
         * Constructs a new FileRemoveDir.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileRemoveDir);

        /** FileRemoveDir id. */
        public id: number;

        /** FileRemoveDir path. */
        public path: string;

        /** FileRemoveDir recursive. */
        public recursive: boolean;

        /**
         * Encodes the specified FileRemoveDir message. Does not implicitly {@link hbb.FileRemoveDir.verify|verify} messages.
         * @param message FileRemoveDir message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileRemoveDir, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileRemoveDir message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileRemoveDir
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileRemoveDir;

        /**
         * Gets the default type url for FileRemoveDir
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileRemoveFile. */
    interface IFileRemoveFile {

        /** FileRemoveFile id */
        id?: (number|null);

        /** FileRemoveFile path */
        path?: (string|null);

        /** FileRemoveFile file_num */
        file_num?: (number|null);
    }

    /** Represents a FileRemoveFile. */
    class FileRemoveFile implements IFileRemoveFile {

        /**
         * Constructs a new FileRemoveFile.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileRemoveFile);

        /** FileRemoveFile id. */
        public id: number;

        /** FileRemoveFile path. */
        public path: string;

        /** FileRemoveFile file_num. */
        public file_num: number;

        /**
         * Encodes the specified FileRemoveFile message. Does not implicitly {@link hbb.FileRemoveFile.verify|verify} messages.
         * @param message FileRemoveFile message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileRemoveFile, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileRemoveFile message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileRemoveFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileRemoveFile;

        /**
         * Gets the default type url for FileRemoveFile
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FileDirCreate. */
    interface IFileDirCreate {

        /** FileDirCreate id */
        id?: (number|null);

        /** FileDirCreate path */
        path?: (string|null);
    }

    /** Represents a FileDirCreate. */
    class FileDirCreate implements IFileDirCreate {

        /**
         * Constructs a new FileDirCreate.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFileDirCreate);

        /** FileDirCreate id. */
        public id: number;

        /** FileDirCreate path. */
        public path: string;

        /**
         * Encodes the specified FileDirCreate message. Does not implicitly {@link hbb.FileDirCreate.verify|verify} messages.
         * @param message FileDirCreate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFileDirCreate, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FileDirCreate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FileDirCreate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FileDirCreate;

        /**
         * Gets the default type url for FileDirCreate
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CliprdrMonitorReady. */
    interface ICliprdrMonitorReady {
    }

    /** Represents a CliprdrMonitorReady. */
    class CliprdrMonitorReady implements ICliprdrMonitorReady {

        /**
         * Constructs a new CliprdrMonitorReady.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICliprdrMonitorReady);

        /**
         * Encodes the specified CliprdrMonitorReady message. Does not implicitly {@link hbb.CliprdrMonitorReady.verify|verify} messages.
         * @param message CliprdrMonitorReady message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICliprdrMonitorReady, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CliprdrMonitorReady message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CliprdrMonitorReady
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CliprdrMonitorReady;

        /**
         * Gets the default type url for CliprdrMonitorReady
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CliprdrFormat. */
    interface ICliprdrFormat {

        /** CliprdrFormat id */
        id?: (number|null);

        /** CliprdrFormat format */
        format?: (string|null);
    }

    /** Represents a CliprdrFormat. */
    class CliprdrFormat implements ICliprdrFormat {

        /**
         * Constructs a new CliprdrFormat.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICliprdrFormat);

        /** CliprdrFormat id. */
        public id: number;

        /** CliprdrFormat format. */
        public format: string;

        /**
         * Encodes the specified CliprdrFormat message. Does not implicitly {@link hbb.CliprdrFormat.verify|verify} messages.
         * @param message CliprdrFormat message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICliprdrFormat, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CliprdrFormat message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CliprdrFormat
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CliprdrFormat;

        /**
         * Gets the default type url for CliprdrFormat
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CliprdrServerFormatList. */
    interface ICliprdrServerFormatList {

        /** CliprdrServerFormatList formats */
        formats?: (hbb.ICliprdrFormat[]|null);
    }

    /** Represents a CliprdrServerFormatList. */
    class CliprdrServerFormatList implements ICliprdrServerFormatList {

        /**
         * Constructs a new CliprdrServerFormatList.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICliprdrServerFormatList);

        /** CliprdrServerFormatList formats. */
        public formats: hbb.ICliprdrFormat[];

        /**
         * Encodes the specified CliprdrServerFormatList message. Does not implicitly {@link hbb.CliprdrServerFormatList.verify|verify} messages.
         * @param message CliprdrServerFormatList message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICliprdrServerFormatList, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CliprdrServerFormatList message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CliprdrServerFormatList
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CliprdrServerFormatList;

        /**
         * Gets the default type url for CliprdrServerFormatList
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CliprdrServerFormatListResponse. */
    interface ICliprdrServerFormatListResponse {

        /** CliprdrServerFormatListResponse msg_flags */
        msg_flags?: (number|null);
    }

    /** Represents a CliprdrServerFormatListResponse. */
    class CliprdrServerFormatListResponse implements ICliprdrServerFormatListResponse {

        /**
         * Constructs a new CliprdrServerFormatListResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICliprdrServerFormatListResponse);

        /** CliprdrServerFormatListResponse msg_flags. */
        public msg_flags: number;

        /**
         * Encodes the specified CliprdrServerFormatListResponse message. Does not implicitly {@link hbb.CliprdrServerFormatListResponse.verify|verify} messages.
         * @param message CliprdrServerFormatListResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICliprdrServerFormatListResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CliprdrServerFormatListResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CliprdrServerFormatListResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CliprdrServerFormatListResponse;

        /**
         * Gets the default type url for CliprdrServerFormatListResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CliprdrServerFormatDataRequest. */
    interface ICliprdrServerFormatDataRequest {

        /** CliprdrServerFormatDataRequest requested_format_id */
        requested_format_id?: (number|null);
    }

    /** Represents a CliprdrServerFormatDataRequest. */
    class CliprdrServerFormatDataRequest implements ICliprdrServerFormatDataRequest {

        /**
         * Constructs a new CliprdrServerFormatDataRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICliprdrServerFormatDataRequest);

        /** CliprdrServerFormatDataRequest requested_format_id. */
        public requested_format_id: number;

        /**
         * Encodes the specified CliprdrServerFormatDataRequest message. Does not implicitly {@link hbb.CliprdrServerFormatDataRequest.verify|verify} messages.
         * @param message CliprdrServerFormatDataRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICliprdrServerFormatDataRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CliprdrServerFormatDataRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CliprdrServerFormatDataRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CliprdrServerFormatDataRequest;

        /**
         * Gets the default type url for CliprdrServerFormatDataRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CliprdrServerFormatDataResponse. */
    interface ICliprdrServerFormatDataResponse {

        /** CliprdrServerFormatDataResponse msg_flags */
        msg_flags?: (number|null);

        /** CliprdrServerFormatDataResponse format_data */
        format_data?: (Uint8Array|null);
    }

    /** Represents a CliprdrServerFormatDataResponse. */
    class CliprdrServerFormatDataResponse implements ICliprdrServerFormatDataResponse {

        /**
         * Constructs a new CliprdrServerFormatDataResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICliprdrServerFormatDataResponse);

        /** CliprdrServerFormatDataResponse msg_flags. */
        public msg_flags: number;

        /** CliprdrServerFormatDataResponse format_data. */
        public format_data: Uint8Array;

        /**
         * Encodes the specified CliprdrServerFormatDataResponse message. Does not implicitly {@link hbb.CliprdrServerFormatDataResponse.verify|verify} messages.
         * @param message CliprdrServerFormatDataResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICliprdrServerFormatDataResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CliprdrServerFormatDataResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CliprdrServerFormatDataResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CliprdrServerFormatDataResponse;

        /**
         * Gets the default type url for CliprdrServerFormatDataResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CliprdrFileContentsRequest. */
    interface ICliprdrFileContentsRequest {

        /** CliprdrFileContentsRequest stream_id */
        stream_id?: (number|null);

        /** CliprdrFileContentsRequest list_index */
        list_index?: (number|null);

        /** CliprdrFileContentsRequest dw_flags */
        dw_flags?: (number|null);

        /** CliprdrFileContentsRequest n_position_low */
        n_position_low?: (number|null);

        /** CliprdrFileContentsRequest n_position_high */
        n_position_high?: (number|null);

        /** CliprdrFileContentsRequest cb_requested */
        cb_requested?: (number|null);

        /** CliprdrFileContentsRequest have_clip_data_id */
        have_clip_data_id?: (boolean|null);

        /** CliprdrFileContentsRequest clip_data_id */
        clip_data_id?: (number|null);
    }

    /** Represents a CliprdrFileContentsRequest. */
    class CliprdrFileContentsRequest implements ICliprdrFileContentsRequest {

        /**
         * Constructs a new CliprdrFileContentsRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICliprdrFileContentsRequest);

        /** CliprdrFileContentsRequest stream_id. */
        public stream_id: number;

        /** CliprdrFileContentsRequest list_index. */
        public list_index: number;

        /** CliprdrFileContentsRequest dw_flags. */
        public dw_flags: number;

        /** CliprdrFileContentsRequest n_position_low. */
        public n_position_low: number;

        /** CliprdrFileContentsRequest n_position_high. */
        public n_position_high: number;

        /** CliprdrFileContentsRequest cb_requested. */
        public cb_requested: number;

        /** CliprdrFileContentsRequest have_clip_data_id. */
        public have_clip_data_id: boolean;

        /** CliprdrFileContentsRequest clip_data_id. */
        public clip_data_id: number;

        /**
         * Encodes the specified CliprdrFileContentsRequest message. Does not implicitly {@link hbb.CliprdrFileContentsRequest.verify|verify} messages.
         * @param message CliprdrFileContentsRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICliprdrFileContentsRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CliprdrFileContentsRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CliprdrFileContentsRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CliprdrFileContentsRequest;

        /**
         * Gets the default type url for CliprdrFileContentsRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CliprdrFileContentsResponse. */
    interface ICliprdrFileContentsResponse {

        /** CliprdrFileContentsResponse msg_flags */
        msg_flags?: (number|null);

        /** CliprdrFileContentsResponse stream_id */
        stream_id?: (number|null);

        /** CliprdrFileContentsResponse requested_data */
        requested_data?: (Uint8Array|null);
    }

    /** Represents a CliprdrFileContentsResponse. */
    class CliprdrFileContentsResponse implements ICliprdrFileContentsResponse {

        /**
         * Constructs a new CliprdrFileContentsResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICliprdrFileContentsResponse);

        /** CliprdrFileContentsResponse msg_flags. */
        public msg_flags: number;

        /** CliprdrFileContentsResponse stream_id. */
        public stream_id: number;

        /** CliprdrFileContentsResponse requested_data. */
        public requested_data: Uint8Array;

        /**
         * Encodes the specified CliprdrFileContentsResponse message. Does not implicitly {@link hbb.CliprdrFileContentsResponse.verify|verify} messages.
         * @param message CliprdrFileContentsResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICliprdrFileContentsResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CliprdrFileContentsResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CliprdrFileContentsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CliprdrFileContentsResponse;

        /**
         * Gets the default type url for CliprdrFileContentsResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CliprdrTryEmpty. */
    interface ICliprdrTryEmpty {
    }

    /** Represents a CliprdrTryEmpty. */
    class CliprdrTryEmpty implements ICliprdrTryEmpty {

        /**
         * Constructs a new CliprdrTryEmpty.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICliprdrTryEmpty);

        /**
         * Encodes the specified CliprdrTryEmpty message. Does not implicitly {@link hbb.CliprdrTryEmpty.verify|verify} messages.
         * @param message CliprdrTryEmpty message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICliprdrTryEmpty, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CliprdrTryEmpty message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CliprdrTryEmpty
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CliprdrTryEmpty;

        /**
         * Gets the default type url for CliprdrTryEmpty
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CliprdrFile. */
    interface ICliprdrFile {

        /** CliprdrFile name */
        name?: (string|null);

        /** CliprdrFile size */
        size?: (number|null);
    }

    /** Represents a CliprdrFile. */
    class CliprdrFile implements ICliprdrFile {

        /**
         * Constructs a new CliprdrFile.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICliprdrFile);

        /** CliprdrFile name. */
        public name: string;

        /** CliprdrFile size. */
        public size: number;

        /**
         * Encodes the specified CliprdrFile message. Does not implicitly {@link hbb.CliprdrFile.verify|verify} messages.
         * @param message CliprdrFile message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICliprdrFile, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CliprdrFile message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CliprdrFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CliprdrFile;

        /**
         * Gets the default type url for CliprdrFile
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CliprdrFiles. */
    interface ICliprdrFiles {

        /** CliprdrFiles files */
        files?: (hbb.ICliprdrFile[]|null);
    }

    /** Represents a CliprdrFiles. */
    class CliprdrFiles implements ICliprdrFiles {

        /**
         * Constructs a new CliprdrFiles.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICliprdrFiles);

        /** CliprdrFiles files. */
        public files: hbb.ICliprdrFile[];

        /**
         * Encodes the specified CliprdrFiles message. Does not implicitly {@link hbb.CliprdrFiles.verify|verify} messages.
         * @param message CliprdrFiles message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICliprdrFiles, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CliprdrFiles message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CliprdrFiles
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CliprdrFiles;

        /**
         * Gets the default type url for CliprdrFiles
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a Cliprdr. */
    interface ICliprdr {

        /** Cliprdr ready */
        ready?: (hbb.ICliprdrMonitorReady|null);

        /** Cliprdr format_list */
        format_list?: (hbb.ICliprdrServerFormatList|null);

        /** Cliprdr format_list_response */
        format_list_response?: (hbb.ICliprdrServerFormatListResponse|null);

        /** Cliprdr format_data_request */
        format_data_request?: (hbb.ICliprdrServerFormatDataRequest|null);

        /** Cliprdr format_data_response */
        format_data_response?: (hbb.ICliprdrServerFormatDataResponse|null);

        /** Cliprdr file_contents_request */
        file_contents_request?: (hbb.ICliprdrFileContentsRequest|null);

        /** Cliprdr file_contents_response */
        file_contents_response?: (hbb.ICliprdrFileContentsResponse|null);

        /** Cliprdr try_empty */
        try_empty?: (hbb.ICliprdrTryEmpty|null);

        /** Cliprdr files */
        files?: (hbb.ICliprdrFiles|null);
    }

    /** Represents a Cliprdr. */
    class Cliprdr implements ICliprdr {

        /**
         * Constructs a new Cliprdr.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICliprdr);

        /** Cliprdr ready. */
        public ready?: (hbb.ICliprdrMonitorReady|null);

        /** Cliprdr format_list. */
        public format_list?: (hbb.ICliprdrServerFormatList|null);

        /** Cliprdr format_list_response. */
        public format_list_response?: (hbb.ICliprdrServerFormatListResponse|null);

        /** Cliprdr format_data_request. */
        public format_data_request?: (hbb.ICliprdrServerFormatDataRequest|null);

        /** Cliprdr format_data_response. */
        public format_data_response?: (hbb.ICliprdrServerFormatDataResponse|null);

        /** Cliprdr file_contents_request. */
        public file_contents_request?: (hbb.ICliprdrFileContentsRequest|null);

        /** Cliprdr file_contents_response. */
        public file_contents_response?: (hbb.ICliprdrFileContentsResponse|null);

        /** Cliprdr try_empty. */
        public try_empty?: (hbb.ICliprdrTryEmpty|null);

        /** Cliprdr files. */
        public files?: (hbb.ICliprdrFiles|null);

        /** Cliprdr union. */
        public union?: ("ready"|"format_list"|"format_list_response"|"format_data_request"|"format_data_response"|"file_contents_request"|"file_contents_response"|"try_empty"|"files");

        /**
         * Encodes the specified Cliprdr message. Does not implicitly {@link hbb.Cliprdr.verify|verify} messages.
         * @param message Cliprdr message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICliprdr, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Cliprdr message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Cliprdr
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.Cliprdr;

        /**
         * Gets the default type url for Cliprdr
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a Resolution. */
    interface IResolution {

        /** Resolution width */
        width?: (number|null);

        /** Resolution height */
        height?: (number|null);
    }

    /** Represents a Resolution. */
    class Resolution implements IResolution {

        /**
         * Constructs a new Resolution.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IResolution);

        /** Resolution width. */
        public width: number;

        /** Resolution height. */
        public height: number;

        /**
         * Encodes the specified Resolution message. Does not implicitly {@link hbb.Resolution.verify|verify} messages.
         * @param message Resolution message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IResolution, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Resolution message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Resolution
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.Resolution;

        /**
         * Gets the default type url for Resolution
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a DisplayResolution. */
    interface IDisplayResolution {

        /** DisplayResolution display */
        display?: (number|null);

        /** DisplayResolution resolution */
        resolution?: (hbb.IResolution|null);
    }

    /** Represents a DisplayResolution. */
    class DisplayResolution implements IDisplayResolution {

        /**
         * Constructs a new DisplayResolution.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IDisplayResolution);

        /** DisplayResolution display. */
        public display: number;

        /** DisplayResolution resolution. */
        public resolution?: (hbb.IResolution|null);

        /**
         * Encodes the specified DisplayResolution message. Does not implicitly {@link hbb.DisplayResolution.verify|verify} messages.
         * @param message DisplayResolution message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IDisplayResolution, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a DisplayResolution message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DisplayResolution
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.DisplayResolution;

        /**
         * Gets the default type url for DisplayResolution
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SupportedResolutions. */
    interface ISupportedResolutions {

        /** SupportedResolutions resolutions */
        resolutions?: (hbb.IResolution[]|null);
    }

    /** Represents a SupportedResolutions. */
    class SupportedResolutions implements ISupportedResolutions {

        /**
         * Constructs a new SupportedResolutions.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ISupportedResolutions);

        /** SupportedResolutions resolutions. */
        public resolutions: hbb.IResolution[];

        /**
         * Encodes the specified SupportedResolutions message. Does not implicitly {@link hbb.SupportedResolutions.verify|verify} messages.
         * @param message SupportedResolutions message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ISupportedResolutions, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SupportedResolutions message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SupportedResolutions
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.SupportedResolutions;

        /**
         * Gets the default type url for SupportedResolutions
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SwitchDisplay. */
    interface ISwitchDisplay {

        /** SwitchDisplay display */
        display?: (number|null);

        /** SwitchDisplay x */
        x?: (number|null);

        /** SwitchDisplay y */
        y?: (number|null);

        /** SwitchDisplay width */
        width?: (number|null);

        /** SwitchDisplay height */
        height?: (number|null);

        /** SwitchDisplay cursor_embedded */
        cursor_embedded?: (boolean|null);

        /** SwitchDisplay resolutions */
        resolutions?: (hbb.ISupportedResolutions|null);

        /** SwitchDisplay original_resolution */
        original_resolution?: (hbb.IResolution|null);
    }

    /** Represents a SwitchDisplay. */
    class SwitchDisplay implements ISwitchDisplay {

        /**
         * Constructs a new SwitchDisplay.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ISwitchDisplay);

        /** SwitchDisplay display. */
        public display: number;

        /** SwitchDisplay x. */
        public x: number;

        /** SwitchDisplay y. */
        public y: number;

        /** SwitchDisplay width. */
        public width: number;

        /** SwitchDisplay height. */
        public height: number;

        /** SwitchDisplay cursor_embedded. */
        public cursor_embedded: boolean;

        /** SwitchDisplay resolutions. */
        public resolutions?: (hbb.ISupportedResolutions|null);

        /** SwitchDisplay original_resolution. */
        public original_resolution?: (hbb.IResolution|null);

        /**
         * Encodes the specified SwitchDisplay message. Does not implicitly {@link hbb.SwitchDisplay.verify|verify} messages.
         * @param message SwitchDisplay message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ISwitchDisplay, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SwitchDisplay message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SwitchDisplay
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.SwitchDisplay;

        /**
         * Gets the default type url for SwitchDisplay
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CaptureDisplays. */
    interface ICaptureDisplays {

        /** CaptureDisplays add */
        add?: (number[]|null);

        /** CaptureDisplays sub */
        sub?: (number[]|null);

        /** CaptureDisplays set */
        set?: (number[]|null);
    }

    /** Represents a CaptureDisplays. */
    class CaptureDisplays implements ICaptureDisplays {

        /**
         * Constructs a new CaptureDisplays.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICaptureDisplays);

        /** CaptureDisplays add. */
        public add: number[];

        /** CaptureDisplays sub. */
        public sub: number[];

        /** CaptureDisplays set. */
        public set: number[];

        /**
         * Encodes the specified CaptureDisplays message. Does not implicitly {@link hbb.CaptureDisplays.verify|verify} messages.
         * @param message CaptureDisplays message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICaptureDisplays, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CaptureDisplays message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CaptureDisplays
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CaptureDisplays;

        /**
         * Gets the default type url for CaptureDisplays
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ToggleVirtualDisplay. */
    interface IToggleVirtualDisplay {

        /** ToggleVirtualDisplay display */
        display?: (number|null);

        /** ToggleVirtualDisplay on */
        on?: (boolean|null);
    }

    /** Represents a ToggleVirtualDisplay. */
    class ToggleVirtualDisplay implements IToggleVirtualDisplay {

        /**
         * Constructs a new ToggleVirtualDisplay.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IToggleVirtualDisplay);

        /** ToggleVirtualDisplay display. */
        public display: number;

        /** ToggleVirtualDisplay on. */
        public on: boolean;

        /**
         * Encodes the specified ToggleVirtualDisplay message. Does not implicitly {@link hbb.ToggleVirtualDisplay.verify|verify} messages.
         * @param message ToggleVirtualDisplay message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IToggleVirtualDisplay, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ToggleVirtualDisplay message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ToggleVirtualDisplay
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ToggleVirtualDisplay;

        /**
         * Gets the default type url for ToggleVirtualDisplay
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TogglePrivacyMode. */
    interface ITogglePrivacyMode {

        /** TogglePrivacyMode impl_key */
        impl_key?: (string|null);

        /** TogglePrivacyMode on */
        on?: (boolean|null);
    }

    /** Represents a TogglePrivacyMode. */
    class TogglePrivacyMode implements ITogglePrivacyMode {

        /**
         * Constructs a new TogglePrivacyMode.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITogglePrivacyMode);

        /** TogglePrivacyMode impl_key. */
        public impl_key: string;

        /** TogglePrivacyMode on. */
        public on: boolean;

        /**
         * Encodes the specified TogglePrivacyMode message. Does not implicitly {@link hbb.TogglePrivacyMode.verify|verify} messages.
         * @param message TogglePrivacyMode message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITogglePrivacyMode, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TogglePrivacyMode message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TogglePrivacyMode
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TogglePrivacyMode;

        /**
         * Gets the default type url for TogglePrivacyMode
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PermissionInfo. */
    interface IPermissionInfo {

        /** PermissionInfo permission */
        permission?: (hbb.PermissionInfo.Permission|null);

        /** PermissionInfo enabled */
        enabled?: (boolean|null);
    }

    /** Represents a PermissionInfo. */
    class PermissionInfo implements IPermissionInfo {

        /**
         * Constructs a new PermissionInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPermissionInfo);

        /** PermissionInfo permission. */
        public permission: hbb.PermissionInfo.Permission;

        /** PermissionInfo enabled. */
        public enabled: boolean;

        /**
         * Encodes the specified PermissionInfo message. Does not implicitly {@link hbb.PermissionInfo.verify|verify} messages.
         * @param message PermissionInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPermissionInfo, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PermissionInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PermissionInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PermissionInfo;

        /**
         * Gets the default type url for PermissionInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PermissionInfo {

        /** Permission enum. */
        enum Permission {
            Keyboard = 0,
            Clipboard = 2,
            Audio = 3,
            File = 4,
            Restart = 5,
            Recording = 6,
            BlockInput = 7,
            PrivacyMode = 8
        }
    }

    /** ImageQuality enum. */
    enum ImageQuality {
        NotSet = 0,
        Low = 2,
        Balanced = 3,
        Best = 4
    }

    /** Properties of a SupportedDecoding. */
    interface ISupportedDecoding {

        /** SupportedDecoding ability_vp9 */
        ability_vp9?: (number|null);

        /** SupportedDecoding ability_h264 */
        ability_h264?: (number|null);

        /** SupportedDecoding ability_h265 */
        ability_h265?: (number|null);

        /** SupportedDecoding prefer */
        prefer?: (hbb.SupportedDecoding.PreferCodec|null);

        /** SupportedDecoding ability_vp8 */
        ability_vp8?: (number|null);

        /** SupportedDecoding ability_av1 */
        ability_av1?: (number|null);

        /** SupportedDecoding i444 */
        i444?: (hbb.ICodecAbility|null);

        /** SupportedDecoding prefer_chroma */
        prefer_chroma?: (hbb.Chroma|null);
    }

    /** Represents a SupportedDecoding. */
    class SupportedDecoding implements ISupportedDecoding {

        /**
         * Constructs a new SupportedDecoding.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ISupportedDecoding);

        /** SupportedDecoding ability_vp9. */
        public ability_vp9: number;

        /** SupportedDecoding ability_h264. */
        public ability_h264: number;

        /** SupportedDecoding ability_h265. */
        public ability_h265: number;

        /** SupportedDecoding prefer. */
        public prefer: hbb.SupportedDecoding.PreferCodec;

        /** SupportedDecoding ability_vp8. */
        public ability_vp8: number;

        /** SupportedDecoding ability_av1. */
        public ability_av1: number;

        /** SupportedDecoding i444. */
        public i444?: (hbb.ICodecAbility|null);

        /** SupportedDecoding prefer_chroma. */
        public prefer_chroma: hbb.Chroma;

        /**
         * Encodes the specified SupportedDecoding message. Does not implicitly {@link hbb.SupportedDecoding.verify|verify} messages.
         * @param message SupportedDecoding message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ISupportedDecoding, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SupportedDecoding message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SupportedDecoding
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.SupportedDecoding;

        /**
         * Gets the default type url for SupportedDecoding
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace SupportedDecoding {

        /** PreferCodec enum. */
        enum PreferCodec {
            Auto = 0,
            VP9 = 1,
            H264 = 2,
            H265 = 3,
            VP8 = 4,
            AV1 = 5
        }
    }

    /** Properties of an OptionMessage. */
    interface IOptionMessage {

        /** OptionMessage image_quality */
        image_quality?: (hbb.ImageQuality|null);

        /** OptionMessage lock_after_session_end */
        lock_after_session_end?: (hbb.OptionMessage.BoolOption|null);

        /** OptionMessage show_remote_cursor */
        show_remote_cursor?: (hbb.OptionMessage.BoolOption|null);

        /** OptionMessage privacy_mode */
        privacy_mode?: (hbb.OptionMessage.BoolOption|null);

        /** OptionMessage block_input */
        block_input?: (hbb.OptionMessage.BoolOption|null);

        /** OptionMessage custom_image_quality */
        custom_image_quality?: (number|null);

        /** OptionMessage disable_audio */
        disable_audio?: (hbb.OptionMessage.BoolOption|null);

        /** OptionMessage disable_clipboard */
        disable_clipboard?: (hbb.OptionMessage.BoolOption|null);

        /** OptionMessage enable_file_transfer */
        enable_file_transfer?: (hbb.OptionMessage.BoolOption|null);

        /** OptionMessage supported_decoding */
        supported_decoding?: (hbb.ISupportedDecoding|null);

        /** OptionMessage custom_fps */
        custom_fps?: (number|null);

        /** OptionMessage disable_keyboard */
        disable_keyboard?: (hbb.OptionMessage.BoolOption|null);

        /** OptionMessage follow_remote_cursor */
        follow_remote_cursor?: (hbb.OptionMessage.BoolOption|null);

        /** OptionMessage follow_remote_window */
        follow_remote_window?: (hbb.OptionMessage.BoolOption|null);

        /** OptionMessage disable_camera */
        disable_camera?: (hbb.OptionMessage.BoolOption|null);

        /** OptionMessage terminal_persistent */
        terminal_persistent?: (hbb.OptionMessage.BoolOption|null);

        /** OptionMessage show_my_cursor */
        show_my_cursor?: (hbb.OptionMessage.BoolOption|null);
    }

    /** Represents an OptionMessage. */
    class OptionMessage implements IOptionMessage {

        /**
         * Constructs a new OptionMessage.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IOptionMessage);

        /** OptionMessage image_quality. */
        public image_quality: hbb.ImageQuality;

        /** OptionMessage lock_after_session_end. */
        public lock_after_session_end: hbb.OptionMessage.BoolOption;

        /** OptionMessage show_remote_cursor. */
        public show_remote_cursor: hbb.OptionMessage.BoolOption;

        /** OptionMessage privacy_mode. */
        public privacy_mode: hbb.OptionMessage.BoolOption;

        /** OptionMessage block_input. */
        public block_input: hbb.OptionMessage.BoolOption;

        /** OptionMessage custom_image_quality. */
        public custom_image_quality: number;

        /** OptionMessage disable_audio. */
        public disable_audio: hbb.OptionMessage.BoolOption;

        /** OptionMessage disable_clipboard. */
        public disable_clipboard: hbb.OptionMessage.BoolOption;

        /** OptionMessage enable_file_transfer. */
        public enable_file_transfer: hbb.OptionMessage.BoolOption;

        /** OptionMessage supported_decoding. */
        public supported_decoding?: (hbb.ISupportedDecoding|null);

        /** OptionMessage custom_fps. */
        public custom_fps: number;

        /** OptionMessage disable_keyboard. */
        public disable_keyboard: hbb.OptionMessage.BoolOption;

        /** OptionMessage follow_remote_cursor. */
        public follow_remote_cursor: hbb.OptionMessage.BoolOption;

        /** OptionMessage follow_remote_window. */
        public follow_remote_window: hbb.OptionMessage.BoolOption;

        /** OptionMessage disable_camera. */
        public disable_camera: hbb.OptionMessage.BoolOption;

        /** OptionMessage terminal_persistent. */
        public terminal_persistent: hbb.OptionMessage.BoolOption;

        /** OptionMessage show_my_cursor. */
        public show_my_cursor: hbb.OptionMessage.BoolOption;

        /**
         * Encodes the specified OptionMessage message. Does not implicitly {@link hbb.OptionMessage.verify|verify} messages.
         * @param message OptionMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IOptionMessage, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an OptionMessage message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OptionMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.OptionMessage;

        /**
         * Gets the default type url for OptionMessage
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace OptionMessage {

        /** BoolOption enum. */
        enum BoolOption {
            NotSet = 0,
            No = 1,
            Yes = 2
        }
    }

    /** Properties of a TestDelay. */
    interface ITestDelay {

        /** TestDelay time */
        time?: (number|null);

        /** TestDelay from_client */
        from_client?: (boolean|null);

        /** TestDelay last_delay */
        last_delay?: (number|null);

        /** TestDelay target_bitrate */
        target_bitrate?: (number|null);
    }

    /** Represents a TestDelay. */
    class TestDelay implements ITestDelay {

        /**
         * Constructs a new TestDelay.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITestDelay);

        /** TestDelay time. */
        public time: number;

        /** TestDelay from_client. */
        public from_client: boolean;

        /** TestDelay last_delay. */
        public last_delay: number;

        /** TestDelay target_bitrate. */
        public target_bitrate: number;

        /**
         * Encodes the specified TestDelay message. Does not implicitly {@link hbb.TestDelay.verify|verify} messages.
         * @param message TestDelay message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITestDelay, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TestDelay message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TestDelay
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TestDelay;

        /**
         * Gets the default type url for TestDelay
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PublicKey. */
    interface IPublicKey {

        /** PublicKey asymmetric_value */
        asymmetric_value?: (Uint8Array|null);

        /** PublicKey symmetric_value */
        symmetric_value?: (Uint8Array|null);

        /** PublicKey kx_version */
        kx_version?: (number|null);
    }

    /** Represents a PublicKey. */
    class PublicKey implements IPublicKey {

        /**
         * Constructs a new PublicKey.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPublicKey);

        /** PublicKey asymmetric_value. */
        public asymmetric_value: Uint8Array;

        /** PublicKey symmetric_value. */
        public symmetric_value: Uint8Array;

        /** PublicKey kx_version. */
        public kx_version: number;

        /**
         * Encodes the specified PublicKey message. Does not implicitly {@link hbb.PublicKey.verify|verify} messages.
         * @param message PublicKey message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPublicKey, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PublicKey message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PublicKey
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PublicKey;

        /**
         * Gets the default type url for PublicKey
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SignedId. */
    interface ISignedId {

        /** SignedId id */
        id?: (Uint8Array|null);
    }

    /** Represents a SignedId. */
    class SignedId implements ISignedId {

        /**
         * Constructs a new SignedId.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ISignedId);

        /** SignedId id. */
        public id: Uint8Array;

        /**
         * Encodes the specified SignedId message. Does not implicitly {@link hbb.SignedId.verify|verify} messages.
         * @param message SignedId message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ISignedId, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SignedId message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SignedId
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.SignedId;

        /**
         * Gets the default type url for SignedId
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an AudioFormat. */
    interface IAudioFormat {

        /** AudioFormat sample_rate */
        sample_rate?: (number|null);

        /** AudioFormat channels */
        channels?: (number|null);
    }

    /** Represents an AudioFormat. */
    class AudioFormat implements IAudioFormat {

        /**
         * Constructs a new AudioFormat.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IAudioFormat);

        /** AudioFormat sample_rate. */
        public sample_rate: number;

        /** AudioFormat channels. */
        public channels: number;

        /**
         * Encodes the specified AudioFormat message. Does not implicitly {@link hbb.AudioFormat.verify|verify} messages.
         * @param message AudioFormat message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IAudioFormat, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AudioFormat message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns AudioFormat
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.AudioFormat;

        /**
         * Gets the default type url for AudioFormat
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an AudioFrame. */
    interface IAudioFrame {

        /** AudioFrame data */
        data?: (Uint8Array|null);
    }

    /** Represents an AudioFrame. */
    class AudioFrame implements IAudioFrame {

        /**
         * Constructs a new AudioFrame.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IAudioFrame);

        /** AudioFrame data. */
        public data: Uint8Array;

        /**
         * Encodes the specified AudioFrame message. Does not implicitly {@link hbb.AudioFrame.verify|verify} messages.
         * @param message AudioFrame message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IAudioFrame, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AudioFrame message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns AudioFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.AudioFrame;

        /**
         * Gets the default type url for AudioFrame
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MessageBox. */
    interface IMessageBox {

        /** MessageBox msgtype */
        msgtype?: (string|null);

        /** MessageBox title */
        title?: (string|null);

        /** MessageBox text */
        text?: (string|null);

        /** MessageBox link */
        link?: (string|null);
    }

    /** Represents a MessageBox. */
    class MessageBox implements IMessageBox {

        /**
         * Constructs a new MessageBox.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IMessageBox);

        /** MessageBox msgtype. */
        public msgtype: string;

        /** MessageBox title. */
        public title: string;

        /** MessageBox text. */
        public text: string;

        /** MessageBox link. */
        public link: string;

        /**
         * Encodes the specified MessageBox message. Does not implicitly {@link hbb.MessageBox.verify|verify} messages.
         * @param message MessageBox message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IMessageBox, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MessageBox message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MessageBox
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.MessageBox;

        /**
         * Gets the default type url for MessageBox
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a BackNotification. */
    interface IBackNotification {

        /** BackNotification privacy_mode_state */
        privacy_mode_state?: (hbb.BackNotification.PrivacyModeState|null);

        /** BackNotification block_input_state */
        block_input_state?: (hbb.BackNotification.BlockInputState|null);

        /** BackNotification details */
        details?: (string|null);

        /** BackNotification impl_key */
        impl_key?: (string|null);
    }

    /** Represents a BackNotification. */
    class BackNotification implements IBackNotification {

        /**
         * Constructs a new BackNotification.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IBackNotification);

        /** BackNotification privacy_mode_state. */
        public privacy_mode_state?: (hbb.BackNotification.PrivacyModeState|null);

        /** BackNotification block_input_state. */
        public block_input_state?: (hbb.BackNotification.BlockInputState|null);

        /** BackNotification details. */
        public details: string;

        /** BackNotification impl_key. */
        public impl_key: string;

        /** BackNotification union. */
        public union?: ("privacy_mode_state"|"block_input_state");

        /**
         * Encodes the specified BackNotification message. Does not implicitly {@link hbb.BackNotification.verify|verify} messages.
         * @param message BackNotification message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IBackNotification, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a BackNotification message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns BackNotification
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.BackNotification;

        /**
         * Gets the default type url for BackNotification
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace BackNotification {

        /** BlockInputState enum. */
        enum BlockInputState {
            BlkStateUnknown = 0,
            BlkOnSucceeded = 2,
            BlkOnFailed = 3,
            BlkOffSucceeded = 4,
            BlkOffFailed = 5
        }

        /** PrivacyModeState enum. */
        enum PrivacyModeState {
            PrvStateUnknown = 0,
            PrvOnByOther = 2,
            PrvNotSupported = 3,
            PrvOnSucceeded = 4,
            PrvOnFailedDenied = 5,
            PrvOnFailedPlugin = 6,
            PrvOnFailed = 7,
            PrvOffSucceeded = 8,
            PrvOffByPeer = 9,
            PrvOffFailed = 10,
            PrvOffUnknown = 11
        }
    }

    /** Properties of an ElevationRequestWithLogon. */
    interface IElevationRequestWithLogon {

        /** ElevationRequestWithLogon username */
        username?: (string|null);

        /** ElevationRequestWithLogon password */
        password?: (string|null);
    }

    /** Represents an ElevationRequestWithLogon. */
    class ElevationRequestWithLogon implements IElevationRequestWithLogon {

        /**
         * Constructs a new ElevationRequestWithLogon.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IElevationRequestWithLogon);

        /** ElevationRequestWithLogon username. */
        public username: string;

        /** ElevationRequestWithLogon password. */
        public password: string;

        /**
         * Encodes the specified ElevationRequestWithLogon message. Does not implicitly {@link hbb.ElevationRequestWithLogon.verify|verify} messages.
         * @param message ElevationRequestWithLogon message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IElevationRequestWithLogon, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an ElevationRequestWithLogon message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ElevationRequestWithLogon
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ElevationRequestWithLogon;

        /**
         * Gets the default type url for ElevationRequestWithLogon
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an ElevationRequest. */
    interface IElevationRequest {

        /** ElevationRequest direct */
        direct?: (boolean|null);

        /** ElevationRequest logon */
        logon?: (hbb.IElevationRequestWithLogon|null);
    }

    /** Represents an ElevationRequest. */
    class ElevationRequest implements IElevationRequest {

        /**
         * Constructs a new ElevationRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IElevationRequest);

        /** ElevationRequest direct. */
        public direct?: (boolean|null);

        /** ElevationRequest logon. */
        public logon?: (hbb.IElevationRequestWithLogon|null);

        /** ElevationRequest union. */
        public union?: ("direct"|"logon");

        /**
         * Encodes the specified ElevationRequest message. Does not implicitly {@link hbb.ElevationRequest.verify|verify} messages.
         * @param message ElevationRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IElevationRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an ElevationRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ElevationRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ElevationRequest;

        /**
         * Gets the default type url for ElevationRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SwitchSidesRequest. */
    interface ISwitchSidesRequest {

        /** SwitchSidesRequest uuid */
        uuid?: (Uint8Array|null);
    }

    /** Represents a SwitchSidesRequest. */
    class SwitchSidesRequest implements ISwitchSidesRequest {

        /**
         * Constructs a new SwitchSidesRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ISwitchSidesRequest);

        /** SwitchSidesRequest uuid. */
        public uuid: Uint8Array;

        /**
         * Encodes the specified SwitchSidesRequest message. Does not implicitly {@link hbb.SwitchSidesRequest.verify|verify} messages.
         * @param message SwitchSidesRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ISwitchSidesRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SwitchSidesRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SwitchSidesRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.SwitchSidesRequest;

        /**
         * Gets the default type url for SwitchSidesRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SwitchSidesResponse. */
    interface ISwitchSidesResponse {

        /** SwitchSidesResponse uuid */
        uuid?: (Uint8Array|null);

        /** SwitchSidesResponse lr */
        lr?: (hbb.ILoginRequest|null);
    }

    /** Represents a SwitchSidesResponse. */
    class SwitchSidesResponse implements ISwitchSidesResponse {

        /**
         * Constructs a new SwitchSidesResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ISwitchSidesResponse);

        /** SwitchSidesResponse uuid. */
        public uuid: Uint8Array;

        /** SwitchSidesResponse lr. */
        public lr?: (hbb.ILoginRequest|null);

        /**
         * Encodes the specified SwitchSidesResponse message. Does not implicitly {@link hbb.SwitchSidesResponse.verify|verify} messages.
         * @param message SwitchSidesResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ISwitchSidesResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SwitchSidesResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SwitchSidesResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.SwitchSidesResponse;

        /**
         * Gets the default type url for SwitchSidesResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SwitchBack. */
    interface ISwitchBack {
    }

    /** Represents a SwitchBack. */
    class SwitchBack implements ISwitchBack {

        /**
         * Constructs a new SwitchBack.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ISwitchBack);

        /**
         * Encodes the specified SwitchBack message. Does not implicitly {@link hbb.SwitchBack.verify|verify} messages.
         * @param message SwitchBack message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ISwitchBack, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SwitchBack message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SwitchBack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.SwitchBack;

        /**
         * Gets the default type url for SwitchBack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PluginRequest. */
    interface IPluginRequest {

        /** PluginRequest id */
        id?: (string|null);

        /** PluginRequest content */
        content?: (Uint8Array|null);
    }

    /** Represents a PluginRequest. */
    class PluginRequest implements IPluginRequest {

        /**
         * Constructs a new PluginRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPluginRequest);

        /** PluginRequest id. */
        public id: string;

        /** PluginRequest content. */
        public content: Uint8Array;

        /**
         * Encodes the specified PluginRequest message. Does not implicitly {@link hbb.PluginRequest.verify|verify} messages.
         * @param message PluginRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPluginRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PluginRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PluginRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PluginRequest;

        /**
         * Gets the default type url for PluginRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PluginFailure. */
    interface IPluginFailure {

        /** PluginFailure id */
        id?: (string|null);

        /** PluginFailure name */
        name?: (string|null);

        /** PluginFailure msg */
        msg?: (string|null);
    }

    /** Represents a PluginFailure. */
    class PluginFailure implements IPluginFailure {

        /**
         * Constructs a new PluginFailure.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPluginFailure);

        /** PluginFailure id. */
        public id: string;

        /** PluginFailure name. */
        public name: string;

        /** PluginFailure msg. */
        public msg: string;

        /**
         * Encodes the specified PluginFailure message. Does not implicitly {@link hbb.PluginFailure.verify|verify} messages.
         * @param message PluginFailure message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPluginFailure, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PluginFailure message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PluginFailure
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PluginFailure;

        /**
         * Gets the default type url for PluginFailure
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a WindowsSessions. */
    interface IWindowsSessions {

        /** WindowsSessions sessions */
        sessions?: (hbb.IWindowsSession[]|null);

        /** WindowsSessions current_sid */
        current_sid?: (number|null);
    }

    /** Represents a WindowsSessions. */
    class WindowsSessions implements IWindowsSessions {

        /**
         * Constructs a new WindowsSessions.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IWindowsSessions);

        /** WindowsSessions sessions. */
        public sessions: hbb.IWindowsSession[];

        /** WindowsSessions current_sid. */
        public current_sid: number;

        /**
         * Encodes the specified WindowsSessions message. Does not implicitly {@link hbb.WindowsSessions.verify|verify} messages.
         * @param message WindowsSessions message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IWindowsSessions, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a WindowsSessions message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns WindowsSessions
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.WindowsSessions;

        /**
         * Gets the default type url for WindowsSessions
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MessageQuery. */
    interface IMessageQuery {

        /** MessageQuery switch_display */
        switch_display?: (number|null);
    }

    /** Represents a MessageQuery. */
    class MessageQuery implements IMessageQuery {

        /**
         * Constructs a new MessageQuery.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IMessageQuery);

        /** MessageQuery switch_display. */
        public switch_display: number;

        /**
         * Encodes the specified MessageQuery message. Does not implicitly {@link hbb.MessageQuery.verify|verify} messages.
         * @param message MessageQuery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IMessageQuery, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MessageQuery message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MessageQuery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.MessageQuery;

        /**
         * Gets the default type url for MessageQuery
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a Misc. */
    interface IMisc {

        /** Misc chat_message */
        chat_message?: (hbb.IChatMessage|null);

        /** Misc switch_display */
        switch_display?: (hbb.ISwitchDisplay|null);

        /** Misc permission_info */
        permission_info?: (hbb.IPermissionInfo|null);

        /** Misc option */
        option?: (hbb.IOptionMessage|null);

        /** Misc audio_format */
        audio_format?: (hbb.IAudioFormat|null);

        /** Misc close_reason */
        close_reason?: (string|null);

        /** Misc refresh_video */
        refresh_video?: (boolean|null);

        /** Misc video_received */
        video_received?: (boolean|null);

        /** Misc back_notification */
        back_notification?: (hbb.IBackNotification|null);

        /** Misc restart_remote_device */
        restart_remote_device?: (boolean|null);

        /** Misc uac */
        uac?: (boolean|null);

        /** Misc foreground_window_elevated */
        foreground_window_elevated?: (boolean|null);

        /** Misc stop_service */
        stop_service?: (boolean|null);

        /** Misc elevation_request */
        elevation_request?: (hbb.IElevationRequest|null);

        /** Misc elevation_response */
        elevation_response?: (string|null);

        /** Misc portable_service_running */
        portable_service_running?: (boolean|null);

        /** Misc switch_sides_request */
        switch_sides_request?: (hbb.ISwitchSidesRequest|null);

        /** Misc switch_back */
        switch_back?: (hbb.ISwitchBack|null);

        /** Misc change_resolution */
        change_resolution?: (hbb.IResolution|null);

        /** Misc plugin_request */
        plugin_request?: (hbb.IPluginRequest|null);

        /** Misc plugin_failure */
        plugin_failure?: (hbb.IPluginFailure|null);

        /** Misc full_speed_fps */
        full_speed_fps?: (number|null);

        /** Misc auto_adjust_fps */
        auto_adjust_fps?: (number|null);

        /** Misc client_record_status */
        client_record_status?: (boolean|null);

        /** Misc capture_displays */
        capture_displays?: (hbb.ICaptureDisplays|null);

        /** Misc refresh_video_display */
        refresh_video_display?: (number|null);

        /** Misc toggle_virtual_display */
        toggle_virtual_display?: (hbb.IToggleVirtualDisplay|null);

        /** Misc toggle_privacy_mode */
        toggle_privacy_mode?: (hbb.ITogglePrivacyMode|null);

        /** Misc supported_encoding */
        supported_encoding?: (hbb.ISupportedEncoding|null);

        /** Misc selected_sid */
        selected_sid?: (number|null);

        /** Misc change_display_resolution */
        change_display_resolution?: (hbb.IDisplayResolution|null);

        /** Misc message_query */
        message_query?: (hbb.IMessageQuery|null);

        /** Misc follow_current_display */
        follow_current_display?: (number|null);

        /** Misc request_cursor_data */
        request_cursor_data?: (number|null);
    }

    /** Represents a Misc. */
    class Misc implements IMisc {

        /**
         * Constructs a new Misc.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IMisc);

        /** Misc chat_message. */
        public chat_message?: (hbb.IChatMessage|null);

        /** Misc switch_display. */
        public switch_display?: (hbb.ISwitchDisplay|null);

        /** Misc permission_info. */
        public permission_info?: (hbb.IPermissionInfo|null);

        /** Misc option. */
        public option?: (hbb.IOptionMessage|null);

        /** Misc audio_format. */
        public audio_format?: (hbb.IAudioFormat|null);

        /** Misc close_reason. */
        public close_reason?: (string|null);

        /** Misc refresh_video. */
        public refresh_video?: (boolean|null);

        /** Misc video_received. */
        public video_received?: (boolean|null);

        /** Misc back_notification. */
        public back_notification?: (hbb.IBackNotification|null);

        /** Misc restart_remote_device. */
        public restart_remote_device?: (boolean|null);

        /** Misc uac. */
        public uac?: (boolean|null);

        /** Misc foreground_window_elevated. */
        public foreground_window_elevated?: (boolean|null);

        /** Misc stop_service. */
        public stop_service?: (boolean|null);

        /** Misc elevation_request. */
        public elevation_request?: (hbb.IElevationRequest|null);

        /** Misc elevation_response. */
        public elevation_response?: (string|null);

        /** Misc portable_service_running. */
        public portable_service_running?: (boolean|null);

        /** Misc switch_sides_request. */
        public switch_sides_request?: (hbb.ISwitchSidesRequest|null);

        /** Misc switch_back. */
        public switch_back?: (hbb.ISwitchBack|null);

        /** Misc change_resolution. */
        public change_resolution?: (hbb.IResolution|null);

        /** Misc plugin_request. */
        public plugin_request?: (hbb.IPluginRequest|null);

        /** Misc plugin_failure. */
        public plugin_failure?: (hbb.IPluginFailure|null);

        /** Misc full_speed_fps. */
        public full_speed_fps?: (number|null);

        /** Misc auto_adjust_fps. */
        public auto_adjust_fps?: (number|null);

        /** Misc client_record_status. */
        public client_record_status?: (boolean|null);

        /** Misc capture_displays. */
        public capture_displays?: (hbb.ICaptureDisplays|null);

        /** Misc refresh_video_display. */
        public refresh_video_display?: (number|null);

        /** Misc toggle_virtual_display. */
        public toggle_virtual_display?: (hbb.IToggleVirtualDisplay|null);

        /** Misc toggle_privacy_mode. */
        public toggle_privacy_mode?: (hbb.ITogglePrivacyMode|null);

        /** Misc supported_encoding. */
        public supported_encoding?: (hbb.ISupportedEncoding|null);

        /** Misc selected_sid. */
        public selected_sid?: (number|null);

        /** Misc change_display_resolution. */
        public change_display_resolution?: (hbb.IDisplayResolution|null);

        /** Misc message_query. */
        public message_query?: (hbb.IMessageQuery|null);

        /** Misc follow_current_display. */
        public follow_current_display?: (number|null);

        /** Misc request_cursor_data. */
        public request_cursor_data?: (number|null);

        /** Misc union. */
        public union?: ("chat_message"|"switch_display"|"permission_info"|"option"|"audio_format"|"close_reason"|"refresh_video"|"video_received"|"back_notification"|"restart_remote_device"|"uac"|"foreground_window_elevated"|"stop_service"|"elevation_request"|"elevation_response"|"portable_service_running"|"switch_sides_request"|"switch_back"|"change_resolution"|"plugin_request"|"plugin_failure"|"full_speed_fps"|"auto_adjust_fps"|"client_record_status"|"capture_displays"|"refresh_video_display"|"toggle_virtual_display"|"toggle_privacy_mode"|"supported_encoding"|"selected_sid"|"change_display_resolution"|"message_query"|"follow_current_display"|"request_cursor_data");

        /**
         * Encodes the specified Misc message. Does not implicitly {@link hbb.Misc.verify|verify} messages.
         * @param message Misc message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IMisc, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Misc message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Misc
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.Misc;

        /**
         * Gets the default type url for Misc
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a VoiceCallRequest. */
    interface IVoiceCallRequest {

        /** VoiceCallRequest req_timestamp */
        req_timestamp?: (number|null);

        /** VoiceCallRequest is_connect */
        is_connect?: (boolean|null);
    }

    /** Represents a VoiceCallRequest. */
    class VoiceCallRequest implements IVoiceCallRequest {

        /**
         * Constructs a new VoiceCallRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IVoiceCallRequest);

        /** VoiceCallRequest req_timestamp. */
        public req_timestamp: number;

        /** VoiceCallRequest is_connect. */
        public is_connect: boolean;

        /**
         * Encodes the specified VoiceCallRequest message. Does not implicitly {@link hbb.VoiceCallRequest.verify|verify} messages.
         * @param message VoiceCallRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IVoiceCallRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a VoiceCallRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns VoiceCallRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.VoiceCallRequest;

        /**
         * Gets the default type url for VoiceCallRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a VoiceCallResponse. */
    interface IVoiceCallResponse {

        /** VoiceCallResponse accepted */
        accepted?: (boolean|null);

        /** VoiceCallResponse req_timestamp */
        req_timestamp?: (number|null);

        /** VoiceCallResponse ack_timestamp */
        ack_timestamp?: (number|null);
    }

    /** Represents a VoiceCallResponse. */
    class VoiceCallResponse implements IVoiceCallResponse {

        /**
         * Constructs a new VoiceCallResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IVoiceCallResponse);

        /** VoiceCallResponse accepted. */
        public accepted: boolean;

        /** VoiceCallResponse req_timestamp. */
        public req_timestamp: number;

        /** VoiceCallResponse ack_timestamp. */
        public ack_timestamp: number;

        /**
         * Encodes the specified VoiceCallResponse message. Does not implicitly {@link hbb.VoiceCallResponse.verify|verify} messages.
         * @param message VoiceCallResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IVoiceCallResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a VoiceCallResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns VoiceCallResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.VoiceCallResponse;

        /**
         * Gets the default type url for VoiceCallResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ScreenshotRequest. */
    interface IScreenshotRequest {

        /** ScreenshotRequest display */
        display?: (number|null);

        /** ScreenshotRequest sid */
        sid?: (string|null);
    }

    /** Represents a ScreenshotRequest. */
    class ScreenshotRequest implements IScreenshotRequest {

        /**
         * Constructs a new ScreenshotRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IScreenshotRequest);

        /** ScreenshotRequest display. */
        public display: number;

        /** ScreenshotRequest sid. */
        public sid: string;

        /**
         * Encodes the specified ScreenshotRequest message. Does not implicitly {@link hbb.ScreenshotRequest.verify|verify} messages.
         * @param message ScreenshotRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IScreenshotRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ScreenshotRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ScreenshotRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ScreenshotRequest;

        /**
         * Gets the default type url for ScreenshotRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ScreenshotResponse. */
    interface IScreenshotResponse {

        /** ScreenshotResponse sid */
        sid?: (string|null);

        /** ScreenshotResponse msg */
        msg?: (string|null);

        /** ScreenshotResponse data */
        data?: (Uint8Array|null);
    }

    /** Represents a ScreenshotResponse. */
    class ScreenshotResponse implements IScreenshotResponse {

        /**
         * Constructs a new ScreenshotResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IScreenshotResponse);

        /** ScreenshotResponse sid. */
        public sid: string;

        /** ScreenshotResponse msg. */
        public msg: string;

        /** ScreenshotResponse data. */
        public data: Uint8Array;

        /**
         * Encodes the specified ScreenshotResponse message. Does not implicitly {@link hbb.ScreenshotResponse.verify|verify} messages.
         * @param message ScreenshotResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IScreenshotResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ScreenshotResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ScreenshotResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ScreenshotResponse;

        /**
         * Gets the default type url for ScreenshotResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an OpenTerminal. */
    interface IOpenTerminal {

        /** OpenTerminal terminal_id */
        terminal_id?: (number|null);

        /** OpenTerminal rows */
        rows?: (number|null);

        /** OpenTerminal cols */
        cols?: (number|null);
    }

    /** Represents an OpenTerminal. */
    class OpenTerminal implements IOpenTerminal {

        /**
         * Constructs a new OpenTerminal.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IOpenTerminal);

        /** OpenTerminal terminal_id. */
        public terminal_id: number;

        /** OpenTerminal rows. */
        public rows: number;

        /** OpenTerminal cols. */
        public cols: number;

        /**
         * Encodes the specified OpenTerminal message. Does not implicitly {@link hbb.OpenTerminal.verify|verify} messages.
         * @param message OpenTerminal message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IOpenTerminal, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an OpenTerminal message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OpenTerminal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.OpenTerminal;

        /**
         * Gets the default type url for OpenTerminal
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ResizeTerminal. */
    interface IResizeTerminal {

        /** ResizeTerminal terminal_id */
        terminal_id?: (number|null);

        /** ResizeTerminal rows */
        rows?: (number|null);

        /** ResizeTerminal cols */
        cols?: (number|null);
    }

    /** Represents a ResizeTerminal. */
    class ResizeTerminal implements IResizeTerminal {

        /**
         * Constructs a new ResizeTerminal.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IResizeTerminal);

        /** ResizeTerminal terminal_id. */
        public terminal_id: number;

        /** ResizeTerminal rows. */
        public rows: number;

        /** ResizeTerminal cols. */
        public cols: number;

        /**
         * Encodes the specified ResizeTerminal message. Does not implicitly {@link hbb.ResizeTerminal.verify|verify} messages.
         * @param message ResizeTerminal message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IResizeTerminal, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ResizeTerminal message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ResizeTerminal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ResizeTerminal;

        /**
         * Gets the default type url for ResizeTerminal
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TerminalData. */
    interface ITerminalData {

        /** TerminalData terminal_id */
        terminal_id?: (number|null);

        /** TerminalData data */
        data?: (Uint8Array|null);

        /** TerminalData compressed */
        compressed?: (boolean|null);
    }

    /** Represents a TerminalData. */
    class TerminalData implements ITerminalData {

        /**
         * Constructs a new TerminalData.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITerminalData);

        /** TerminalData terminal_id. */
        public terminal_id: number;

        /** TerminalData data. */
        public data: Uint8Array;

        /** TerminalData compressed. */
        public compressed: boolean;

        /**
         * Encodes the specified TerminalData message. Does not implicitly {@link hbb.TerminalData.verify|verify} messages.
         * @param message TerminalData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITerminalData, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TerminalData message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TerminalData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TerminalData;

        /**
         * Gets the default type url for TerminalData
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a CloseTerminal. */
    interface ICloseTerminal {

        /** CloseTerminal terminal_id */
        terminal_id?: (number|null);
    }

    /** Represents a CloseTerminal. */
    class CloseTerminal implements ICloseTerminal {

        /**
         * Constructs a new CloseTerminal.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ICloseTerminal);

        /** CloseTerminal terminal_id. */
        public terminal_id: number;

        /**
         * Encodes the specified CloseTerminal message. Does not implicitly {@link hbb.CloseTerminal.verify|verify} messages.
         * @param message CloseTerminal message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ICloseTerminal, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CloseTerminal message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns CloseTerminal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.CloseTerminal;

        /**
         * Gets the default type url for CloseTerminal
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TerminalAction. */
    interface ITerminalAction {

        /** TerminalAction open */
        open?: (hbb.IOpenTerminal|null);

        /** TerminalAction data */
        data?: (hbb.ITerminalData|null);

        /** TerminalAction resize */
        resize?: (hbb.IResizeTerminal|null);

        /** TerminalAction close */
        close?: (hbb.ICloseTerminal|null);
    }

    /** Represents a TerminalAction. */
    class TerminalAction implements ITerminalAction {

        /**
         * Constructs a new TerminalAction.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITerminalAction);

        /** TerminalAction open. */
        public open?: (hbb.IOpenTerminal|null);

        /** TerminalAction data. */
        public data?: (hbb.ITerminalData|null);

        /** TerminalAction resize. */
        public resize?: (hbb.IResizeTerminal|null);

        /** TerminalAction close. */
        public close?: (hbb.ICloseTerminal|null);

        /** TerminalAction union. */
        public union?: ("open"|"data"|"resize"|"close");

        /**
         * Encodes the specified TerminalAction message. Does not implicitly {@link hbb.TerminalAction.verify|verify} messages.
         * @param message TerminalAction message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITerminalAction, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TerminalAction message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TerminalAction
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TerminalAction;

        /**
         * Gets the default type url for TerminalAction
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TerminalOpened. */
    interface ITerminalOpened {

        /** TerminalOpened terminal_id */
        terminal_id?: (number|null);

        /** TerminalOpened success */
        success?: (boolean|null);

        /** TerminalOpened message */
        message?: (string|null);

        /** TerminalOpened pid */
        pid?: (number|null);

        /** TerminalOpened service_id */
        service_id?: (string|null);

        /** TerminalOpened persistent_sessions */
        persistent_sessions?: (number[]|null);

        /** TerminalOpened replay_terminal_output */
        replay_terminal_output?: (boolean|null);
    }

    /** Represents a TerminalOpened. */
    class TerminalOpened implements ITerminalOpened {

        /**
         * Constructs a new TerminalOpened.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITerminalOpened);

        /** TerminalOpened terminal_id. */
        public terminal_id: number;

        /** TerminalOpened success. */
        public success: boolean;

        /** TerminalOpened message. */
        public message: string;

        /** TerminalOpened pid. */
        public pid: number;

        /** TerminalOpened service_id. */
        public service_id: string;

        /** TerminalOpened persistent_sessions. */
        public persistent_sessions: number[];

        /** TerminalOpened replay_terminal_output. */
        public replay_terminal_output: boolean;

        /**
         * Encodes the specified TerminalOpened message. Does not implicitly {@link hbb.TerminalOpened.verify|verify} messages.
         * @param message TerminalOpened message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITerminalOpened, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TerminalOpened message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TerminalOpened
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TerminalOpened;

        /**
         * Gets the default type url for TerminalOpened
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TerminalClosed. */
    interface ITerminalClosed {

        /** TerminalClosed terminal_id */
        terminal_id?: (number|null);

        /** TerminalClosed exit_code */
        exit_code?: (number|null);
    }

    /** Represents a TerminalClosed. */
    class TerminalClosed implements ITerminalClosed {

        /**
         * Constructs a new TerminalClosed.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITerminalClosed);

        /** TerminalClosed terminal_id. */
        public terminal_id: number;

        /** TerminalClosed exit_code. */
        public exit_code: number;

        /**
         * Encodes the specified TerminalClosed message. Does not implicitly {@link hbb.TerminalClosed.verify|verify} messages.
         * @param message TerminalClosed message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITerminalClosed, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TerminalClosed message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TerminalClosed
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TerminalClosed;

        /**
         * Gets the default type url for TerminalClosed
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TerminalError. */
    interface ITerminalError {

        /** TerminalError terminal_id */
        terminal_id?: (number|null);

        /** TerminalError message */
        message?: (string|null);
    }

    /** Represents a TerminalError. */
    class TerminalError implements ITerminalError {

        /**
         * Constructs a new TerminalError.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITerminalError);

        /** TerminalError terminal_id. */
        public terminal_id: number;

        /** TerminalError message. */
        public message: string;

        /**
         * Encodes the specified TerminalError message. Does not implicitly {@link hbb.TerminalError.verify|verify} messages.
         * @param message TerminalError message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITerminalError, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TerminalError message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TerminalError
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TerminalError;

        /**
         * Gets the default type url for TerminalError
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TerminalResponse. */
    interface ITerminalResponse {

        /** TerminalResponse opened */
        opened?: (hbb.ITerminalOpened|null);

        /** TerminalResponse data */
        data?: (hbb.ITerminalData|null);

        /** TerminalResponse closed */
        closed?: (hbb.ITerminalClosed|null);

        /** TerminalResponse error */
        error?: (hbb.ITerminalError|null);
    }

    /** Represents a TerminalResponse. */
    class TerminalResponse implements ITerminalResponse {

        /**
         * Constructs a new TerminalResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITerminalResponse);

        /** TerminalResponse opened. */
        public opened?: (hbb.ITerminalOpened|null);

        /** TerminalResponse data. */
        public data?: (hbb.ITerminalData|null);

        /** TerminalResponse closed. */
        public closed?: (hbb.ITerminalClosed|null);

        /** TerminalResponse error. */
        public error?: (hbb.ITerminalError|null);

        /** TerminalResponse union. */
        public union?: ("opened"|"data"|"closed"|"error");

        /**
         * Encodes the specified TerminalResponse message. Does not implicitly {@link hbb.TerminalResponse.verify|verify} messages.
         * @param message TerminalResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITerminalResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TerminalResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TerminalResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TerminalResponse;

        /**
         * Gets the default type url for TerminalResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PortForwardOpen. */
    interface IPortForwardOpen {

        /** PortForwardOpen channel_id */
        channel_id?: (number|null);

        /** PortForwardOpen host */
        host?: (string|null);

        /** PortForwardOpen port */
        port?: (number|null);

        /** PortForwardOpen window */
        window?: (number|null);
    }

    /** Represents a PortForwardOpen. */
    class PortForwardOpen implements IPortForwardOpen {

        /**
         * Constructs a new PortForwardOpen.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPortForwardOpen);

        /** PortForwardOpen channel_id. */
        public channel_id: number;

        /** PortForwardOpen host. */
        public host: string;

        /** PortForwardOpen port. */
        public port: number;

        /** PortForwardOpen window. */
        public window: number;

        /**
         * Encodes the specified PortForwardOpen message. Does not implicitly {@link hbb.PortForwardOpen.verify|verify} messages.
         * @param message PortForwardOpen message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPortForwardOpen, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PortForwardOpen message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PortForwardOpen
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PortForwardOpen;

        /**
         * Gets the default type url for PortForwardOpen
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PortForwardOpened. */
    interface IPortForwardOpened {

        /** PortForwardOpened channel_id */
        channel_id?: (number|null);

        /** PortForwardOpened success */
        success?: (boolean|null);

        /** PortForwardOpened message */
        message?: (string|null);

        /** PortForwardOpened window */
        window?: (number|null);
    }

    /** Represents a PortForwardOpened. */
    class PortForwardOpened implements IPortForwardOpened {

        /**
         * Constructs a new PortForwardOpened.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPortForwardOpened);

        /** PortForwardOpened channel_id. */
        public channel_id: number;

        /** PortForwardOpened success. */
        public success: boolean;

        /** PortForwardOpened message. */
        public message: string;

        /** PortForwardOpened window. */
        public window: number;

        /**
         * Encodes the specified PortForwardOpened message. Does not implicitly {@link hbb.PortForwardOpened.verify|verify} messages.
         * @param message PortForwardOpened message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPortForwardOpened, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PortForwardOpened message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PortForwardOpened
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PortForwardOpened;

        /**
         * Gets the default type url for PortForwardOpened
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PortForwardData. */
    interface IPortForwardData {

        /** PortForwardData channel_id */
        channel_id?: (number|null);

        /** PortForwardData data */
        data?: (Uint8Array|null);
    }

    /** Represents a PortForwardData. */
    class PortForwardData implements IPortForwardData {

        /**
         * Constructs a new PortForwardData.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPortForwardData);

        /** PortForwardData channel_id. */
        public channel_id: number;

        /** PortForwardData data. */
        public data: Uint8Array;

        /**
         * Encodes the specified PortForwardData message. Does not implicitly {@link hbb.PortForwardData.verify|verify} messages.
         * @param message PortForwardData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPortForwardData, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PortForwardData message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PortForwardData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PortForwardData;

        /**
         * Gets the default type url for PortForwardData
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PortForwardClose. */
    interface IPortForwardClose {

        /** PortForwardClose channel_id */
        channel_id?: (number|null);
    }

    /** Represents a PortForwardClose. */
    class PortForwardClose implements IPortForwardClose {

        /**
         * Constructs a new PortForwardClose.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPortForwardClose);

        /** PortForwardClose channel_id. */
        public channel_id: number;

        /**
         * Encodes the specified PortForwardClose message. Does not implicitly {@link hbb.PortForwardClose.verify|verify} messages.
         * @param message PortForwardClose message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPortForwardClose, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PortForwardClose message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PortForwardClose
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PortForwardClose;

        /**
         * Gets the default type url for PortForwardClose
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PortForwardWindowUpdate. */
    interface IPortForwardWindowUpdate {

        /** PortForwardWindowUpdate channel_id */
        channel_id?: (number|null);

        /** PortForwardWindowUpdate add */
        add?: (number|null);
    }

    /** Represents a PortForwardWindowUpdate. */
    class PortForwardWindowUpdate implements IPortForwardWindowUpdate {

        /**
         * Constructs a new PortForwardWindowUpdate.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPortForwardWindowUpdate);

        /** PortForwardWindowUpdate channel_id. */
        public channel_id: number;

        /** PortForwardWindowUpdate add. */
        public add: number;

        /**
         * Encodes the specified PortForwardWindowUpdate message. Does not implicitly {@link hbb.PortForwardWindowUpdate.verify|verify} messages.
         * @param message PortForwardWindowUpdate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPortForwardWindowUpdate, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PortForwardWindowUpdate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PortForwardWindowUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PortForwardWindowUpdate;

        /**
         * Gets the default type url for PortForwardWindowUpdate
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PortForwardChannel. */
    interface IPortForwardChannel {

        /** PortForwardChannel open */
        open?: (hbb.IPortForwardOpen|null);

        /** PortForwardChannel opened */
        opened?: (hbb.IPortForwardOpened|null);

        /** PortForwardChannel data */
        data?: (hbb.IPortForwardData|null);

        /** PortForwardChannel close */
        close?: (hbb.IPortForwardClose|null);

        /** PortForwardChannel window_update */
        window_update?: (hbb.IPortForwardWindowUpdate|null);
    }

    /** Represents a PortForwardChannel. */
    class PortForwardChannel implements IPortForwardChannel {

        /**
         * Constructs a new PortForwardChannel.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPortForwardChannel);

        /** PortForwardChannel open. */
        public open?: (hbb.IPortForwardOpen|null);

        /** PortForwardChannel opened. */
        public opened?: (hbb.IPortForwardOpened|null);

        /** PortForwardChannel data. */
        public data?: (hbb.IPortForwardData|null);

        /** PortForwardChannel close. */
        public close?: (hbb.IPortForwardClose|null);

        /** PortForwardChannel window_update. */
        public window_update?: (hbb.IPortForwardWindowUpdate|null);

        /** PortForwardChannel union. */
        public union?: ("open"|"opened"|"data"|"close"|"window_update");

        /**
         * Encodes the specified PortForwardChannel message. Does not implicitly {@link hbb.PortForwardChannel.verify|verify} messages.
         * @param message PortForwardChannel message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPortForwardChannel, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PortForwardChannel message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PortForwardChannel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PortForwardChannel;

        /**
         * Gets the default type url for PortForwardChannel
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a Message. */
    interface IMessage {

        /** Message signed_id */
        signed_id?: (hbb.ISignedId|null);

        /** Message public_key */
        public_key?: (hbb.IPublicKey|null);

        /** Message test_delay */
        test_delay?: (hbb.ITestDelay|null);

        /** Message video_frame */
        video_frame?: (hbb.IVideoFrame|null);

        /** Message login_request */
        login_request?: (hbb.ILoginRequest|null);

        /** Message login_response */
        login_response?: (hbb.ILoginResponse|null);

        /** Message hash */
        hash?: (hbb.IHash|null);

        /** Message mouse_event */
        mouse_event?: (hbb.IMouseEvent|null);

        /** Message audio_frame */
        audio_frame?: (hbb.IAudioFrame|null);

        /** Message cursor_data */
        cursor_data?: (hbb.ICursorData|null);

        /** Message cursor_position */
        cursor_position?: (hbb.ICursorPosition|null);

        /** Message cursor_id */
        cursor_id?: (number|null);

        /** Message key_event */
        key_event?: (hbb.IKeyEvent|null);

        /** Message clipboard */
        clipboard?: (hbb.IClipboard|null);

        /** Message file_action */
        file_action?: (hbb.IFileAction|null);

        /** Message file_response */
        file_response?: (hbb.IFileResponse|null);

        /** Message misc */
        misc?: (hbb.IMisc|null);

        /** Message cliprdr */
        cliprdr?: (hbb.ICliprdr|null);

        /** Message message_box */
        message_box?: (hbb.IMessageBox|null);

        /** Message switch_sides_response */
        switch_sides_response?: (hbb.ISwitchSidesResponse|null);

        /** Message voice_call_request */
        voice_call_request?: (hbb.IVoiceCallRequest|null);

        /** Message voice_call_response */
        voice_call_response?: (hbb.IVoiceCallResponse|null);

        /** Message peer_info */
        peer_info?: (hbb.IPeerInfo|null);

        /** Message pointer_device_event */
        pointer_device_event?: (hbb.IPointerDeviceEvent|null);

        /** Message auth_2fa */
        auth_2fa?: (hbb.IAuth2FA|null);

        /** Message multi_clipboards */
        multi_clipboards?: (hbb.IMultiClipboards|null);

        /** Message screenshot_request */
        screenshot_request?: (hbb.IScreenshotRequest|null);

        /** Message screenshot_response */
        screenshot_response?: (hbb.IScreenshotResponse|null);

        /** Message terminal_action */
        terminal_action?: (hbb.ITerminalAction|null);

        /** Message terminal_response */
        terminal_response?: (hbb.ITerminalResponse|null);

        /** Message port_forward_channel */
        port_forward_channel?: (hbb.IPortForwardChannel|null);

        /** Message os_login */
        os_login?: (hbb.IOSLogin|null);
    }

    /** Represents a Message. */
    class Message implements IMessage {

        /**
         * Constructs a new Message.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IMessage);

        /** Message signed_id. */
        public signed_id?: (hbb.ISignedId|null);

        /** Message public_key. */
        public public_key?: (hbb.IPublicKey|null);

        /** Message test_delay. */
        public test_delay?: (hbb.ITestDelay|null);

        /** Message video_frame. */
        public video_frame?: (hbb.IVideoFrame|null);

        /** Message login_request. */
        public login_request?: (hbb.ILoginRequest|null);

        /** Message login_response. */
        public login_response?: (hbb.ILoginResponse|null);

        /** Message hash. */
        public hash?: (hbb.IHash|null);

        /** Message mouse_event. */
        public mouse_event?: (hbb.IMouseEvent|null);

        /** Message audio_frame. */
        public audio_frame?: (hbb.IAudioFrame|null);

        /** Message cursor_data. */
        public cursor_data?: (hbb.ICursorData|null);

        /** Message cursor_position. */
        public cursor_position?: (hbb.ICursorPosition|null);

        /** Message cursor_id. */
        public cursor_id?: (number|null);

        /** Message key_event. */
        public key_event?: (hbb.IKeyEvent|null);

        /** Message clipboard. */
        public clipboard?: (hbb.IClipboard|null);

        /** Message file_action. */
        public file_action?: (hbb.IFileAction|null);

        /** Message file_response. */
        public file_response?: (hbb.IFileResponse|null);

        /** Message misc. */
        public misc?: (hbb.IMisc|null);

        /** Message cliprdr. */
        public cliprdr?: (hbb.ICliprdr|null);

        /** Message message_box. */
        public message_box?: (hbb.IMessageBox|null);

        /** Message switch_sides_response. */
        public switch_sides_response?: (hbb.ISwitchSidesResponse|null);

        /** Message voice_call_request. */
        public voice_call_request?: (hbb.IVoiceCallRequest|null);

        /** Message voice_call_response. */
        public voice_call_response?: (hbb.IVoiceCallResponse|null);

        /** Message peer_info. */
        public peer_info?: (hbb.IPeerInfo|null);

        /** Message pointer_device_event. */
        public pointer_device_event?: (hbb.IPointerDeviceEvent|null);

        /** Message auth_2fa. */
        public auth_2fa?: (hbb.IAuth2FA|null);

        /** Message multi_clipboards. */
        public multi_clipboards?: (hbb.IMultiClipboards|null);

        /** Message screenshot_request. */
        public screenshot_request?: (hbb.IScreenshotRequest|null);

        /** Message screenshot_response. */
        public screenshot_response?: (hbb.IScreenshotResponse|null);

        /** Message terminal_action. */
        public terminal_action?: (hbb.ITerminalAction|null);

        /** Message terminal_response. */
        public terminal_response?: (hbb.ITerminalResponse|null);

        /** Message port_forward_channel. */
        public port_forward_channel?: (hbb.IPortForwardChannel|null);

        /** Message os_login. */
        public os_login?: (hbb.IOSLogin|null);

        /** Message union. */
        public union?: ("signed_id"|"public_key"|"test_delay"|"video_frame"|"login_request"|"login_response"|"hash"|"mouse_event"|"audio_frame"|"cursor_data"|"cursor_position"|"cursor_id"|"key_event"|"clipboard"|"file_action"|"file_response"|"misc"|"cliprdr"|"message_box"|"switch_sides_response"|"voice_call_request"|"voice_call_response"|"peer_info"|"pointer_device_event"|"auth_2fa"|"multi_clipboards"|"screenshot_request"|"screenshot_response"|"terminal_action"|"terminal_response"|"port_forward_channel"|"os_login");

        /**
         * Encodes the specified Message message. Does not implicitly {@link hbb.Message.verify|verify} messages.
         * @param message Message message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IMessage, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Message message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Message
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.Message;

        /**
         * Gets the default type url for Message
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an IdPk. */
    interface IIdPk {

        /** IdPk id */
        id?: (string|null);

        /** IdPk pk */
        pk?: (Uint8Array|null);

        /** IdPk dtls_fingerprint */
        dtls_fingerprint?: (string|null);

        /** IdPk kx_version */
        kx_version?: (number|null);
    }

    /** Represents an IdPk. */
    class IdPk implements IIdPk {

        /**
         * Constructs a new IdPk.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IIdPk);

        /** IdPk id. */
        public id: string;

        /** IdPk pk. */
        public pk: Uint8Array;

        /** IdPk dtls_fingerprint. */
        public dtls_fingerprint: string;

        /** IdPk kx_version. */
        public kx_version: number;

        /**
         * Encodes the specified IdPk message. Does not implicitly {@link hbb.IdPk.verify|verify} messages.
         * @param message IdPk message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IIdPk, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an IdPk message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns IdPk
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.IdPk;

        /**
         * Gets the default type url for IdPk
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a RegisterPeer. */
    interface IRegisterPeer {

        /** RegisterPeer id */
        id?: (string|null);

        /** RegisterPeer serial */
        serial?: (number|null);
    }

    /** Represents a RegisterPeer. */
    class RegisterPeer implements IRegisterPeer {

        /**
         * Constructs a new RegisterPeer.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IRegisterPeer);

        /** RegisterPeer id. */
        public id: string;

        /** RegisterPeer serial. */
        public serial: number;

        /**
         * Encodes the specified RegisterPeer message. Does not implicitly {@link hbb.RegisterPeer.verify|verify} messages.
         * @param message RegisterPeer message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IRegisterPeer, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RegisterPeer message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RegisterPeer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.RegisterPeer;

        /**
         * Gets the default type url for RegisterPeer
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** ConnType enum. */
    enum ConnType {
        DEFAULT_CONN = 0,
        FILE_TRANSFER = 1,
        PORT_FORWARD = 2,
        RDP = 3,
        VIEW_CAMERA = 4,
        TERMINAL = 5
    }

    /** Properties of a RegisterPeerResponse. */
    interface IRegisterPeerResponse {

        /** RegisterPeerResponse request_pk */
        request_pk?: (boolean|null);
    }

    /** Represents a RegisterPeerResponse. */
    class RegisterPeerResponse implements IRegisterPeerResponse {

        /**
         * Constructs a new RegisterPeerResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IRegisterPeerResponse);

        /** RegisterPeerResponse request_pk. */
        public request_pk: boolean;

        /**
         * Encodes the specified RegisterPeerResponse message. Does not implicitly {@link hbb.RegisterPeerResponse.verify|verify} messages.
         * @param message RegisterPeerResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IRegisterPeerResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RegisterPeerResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RegisterPeerResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.RegisterPeerResponse;

        /**
         * Gets the default type url for RegisterPeerResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PunchHoleRequest. */
    interface IPunchHoleRequest {

        /** PunchHoleRequest id */
        id?: (string|null);

        /** PunchHoleRequest nat_type */
        nat_type?: (hbb.NatType|null);

        /** PunchHoleRequest licence_key */
        licence_key?: (string|null);

        /** PunchHoleRequest conn_type */
        conn_type?: (hbb.ConnType|null);

        /** PunchHoleRequest token */
        token?: (string|null);

        /** PunchHoleRequest version */
        version?: (string|null);

        /** PunchHoleRequest udp_port */
        udp_port?: (number|null);

        /** PunchHoleRequest force_relay */
        force_relay?: (boolean|null);

        /** PunchHoleRequest upnp_port */
        upnp_port?: (number|null);

        /** PunchHoleRequest socket_addr_v6 */
        socket_addr_v6?: (Uint8Array|null);

        /** PunchHoleRequest switch_code */
        switch_code?: (string|null);

        /** PunchHoleRequest webrtc_sdp_offer */
        webrtc_sdp_offer?: (string|null);
    }

    /** Represents a PunchHoleRequest. */
    class PunchHoleRequest implements IPunchHoleRequest {

        /**
         * Constructs a new PunchHoleRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPunchHoleRequest);

        /** PunchHoleRequest id. */
        public id: string;

        /** PunchHoleRequest nat_type. */
        public nat_type: hbb.NatType;

        /** PunchHoleRequest licence_key. */
        public licence_key: string;

        /** PunchHoleRequest conn_type. */
        public conn_type: hbb.ConnType;

        /** PunchHoleRequest token. */
        public token: string;

        /** PunchHoleRequest version. */
        public version: string;

        /** PunchHoleRequest udp_port. */
        public udp_port: number;

        /** PunchHoleRequest force_relay. */
        public force_relay: boolean;

        /** PunchHoleRequest upnp_port. */
        public upnp_port: number;

        /** PunchHoleRequest socket_addr_v6. */
        public socket_addr_v6: Uint8Array;

        /** PunchHoleRequest switch_code. */
        public switch_code: string;

        /** PunchHoleRequest webrtc_sdp_offer. */
        public webrtc_sdp_offer: string;

        /**
         * Encodes the specified PunchHoleRequest message. Does not implicitly {@link hbb.PunchHoleRequest.verify|verify} messages.
         * @param message PunchHoleRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPunchHoleRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PunchHoleRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PunchHoleRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PunchHoleRequest;

        /**
         * Gets the default type url for PunchHoleRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a ControlPermissions. */
    interface IControlPermissions {

        /** ControlPermissions permissions */
        permissions?: (number|null);
    }

    /** Represents a ControlPermissions. */
    class ControlPermissions implements IControlPermissions {

        /**
         * Constructs a new ControlPermissions.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IControlPermissions);

        /** ControlPermissions permissions. */
        public permissions: number;

        /**
         * Encodes the specified ControlPermissions message. Does not implicitly {@link hbb.ControlPermissions.verify|verify} messages.
         * @param message ControlPermissions message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IControlPermissions, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ControlPermissions message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ControlPermissions
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ControlPermissions;

        /**
         * Gets the default type url for ControlPermissions
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace ControlPermissions {

        /** Permission enum. */
        enum Permission {
            keyboard = 0,
            remote_printer = 1,
            clipboard = 2,
            file = 3,
            audio = 4,
            camera = 5,
            terminal = 6,
            tunnel = 7,
            restart = 8,
            recording = 9,
            block_input = 10,
            remote_modify = 11,
            privacy_mode = 12,
            usb = 13
        }
    }

    /** Properties of a ControlledContext. */
    interface IControlledContext {

        /** ControlledContext conn_audit_ref */
        conn_audit_ref?: (string|null);
    }

    /** Represents a ControlledContext. */
    class ControlledContext implements IControlledContext {

        /**
         * Constructs a new ControlledContext.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IControlledContext);

        /** ControlledContext conn_audit_ref. */
        public conn_audit_ref: string;

        /**
         * Encodes the specified ControlledContext message. Does not implicitly {@link hbb.ControlledContext.verify|verify} messages.
         * @param message ControlledContext message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IControlledContext, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ControlledContext message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ControlledContext
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ControlledContext;

        /**
         * Gets the default type url for ControlledContext
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PunchHole. */
    interface IPunchHole {

        /** PunchHole socket_addr */
        socket_addr?: (Uint8Array|null);

        /** PunchHole relay_server */
        relay_server?: (string|null);

        /** PunchHole nat_type */
        nat_type?: (hbb.NatType|null);

        /** PunchHole udp_port */
        udp_port?: (number|null);

        /** PunchHole force_relay */
        force_relay?: (boolean|null);

        /** PunchHole upnp_port */
        upnp_port?: (number|null);

        /** PunchHole socket_addr_v6 */
        socket_addr_v6?: (Uint8Array|null);

        /** PunchHole control_permissions */
        control_permissions?: (hbb.IControlPermissions|null);

        /** PunchHole controlled_context */
        controlled_context?: (hbb.IControlledContext|null);

        /** PunchHole webrtc_sdp_offer */
        webrtc_sdp_offer?: (string|null);
    }

    /** Represents a PunchHole. */
    class PunchHole implements IPunchHole {

        /**
         * Constructs a new PunchHole.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPunchHole);

        /** PunchHole socket_addr. */
        public socket_addr: Uint8Array;

        /** PunchHole relay_server. */
        public relay_server: string;

        /** PunchHole nat_type. */
        public nat_type: hbb.NatType;

        /** PunchHole udp_port. */
        public udp_port: number;

        /** PunchHole force_relay. */
        public force_relay: boolean;

        /** PunchHole upnp_port. */
        public upnp_port: number;

        /** PunchHole socket_addr_v6. */
        public socket_addr_v6: Uint8Array;

        /** PunchHole control_permissions. */
        public control_permissions?: (hbb.IControlPermissions|null);

        /** PunchHole controlled_context. */
        public controlled_context?: (hbb.IControlledContext|null);

        /** PunchHole webrtc_sdp_offer. */
        public webrtc_sdp_offer: string;

        /**
         * Encodes the specified PunchHole message. Does not implicitly {@link hbb.PunchHole.verify|verify} messages.
         * @param message PunchHole message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPunchHole, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PunchHole message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PunchHole
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PunchHole;

        /**
         * Gets the default type url for PunchHole
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TestNatRequest. */
    interface ITestNatRequest {

        /** TestNatRequest serial */
        serial?: (number|null);
    }

    /** Represents a TestNatRequest. */
    class TestNatRequest implements ITestNatRequest {

        /**
         * Constructs a new TestNatRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITestNatRequest);

        /** TestNatRequest serial. */
        public serial: number;

        /**
         * Encodes the specified TestNatRequest message. Does not implicitly {@link hbb.TestNatRequest.verify|verify} messages.
         * @param message TestNatRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITestNatRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TestNatRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TestNatRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TestNatRequest;

        /**
         * Gets the default type url for TestNatRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TestNatResponse. */
    interface ITestNatResponse {

        /** TestNatResponse port */
        port?: (number|null);

        /** TestNatResponse cu */
        cu?: (hbb.IConfigUpdate|null);
    }

    /** Represents a TestNatResponse. */
    class TestNatResponse implements ITestNatResponse {

        /**
         * Constructs a new TestNatResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ITestNatResponse);

        /** TestNatResponse port. */
        public port: number;

        /** TestNatResponse cu. */
        public cu?: (hbb.IConfigUpdate|null);

        /**
         * Encodes the specified TestNatResponse message. Does not implicitly {@link hbb.TestNatResponse.verify|verify} messages.
         * @param message TestNatResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ITestNatResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TestNatResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TestNatResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.TestNatResponse;

        /**
         * Gets the default type url for TestNatResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** NatType enum. */
    enum NatType {
        UNKNOWN_NAT = 0,
        ASYMMETRIC = 1,
        SYMMETRIC = 2
    }

    /** Properties of a PunchHoleSent. */
    interface IPunchHoleSent {

        /** PunchHoleSent socket_addr */
        socket_addr?: (Uint8Array|null);

        /** PunchHoleSent id */
        id?: (string|null);

        /** PunchHoleSent relay_server */
        relay_server?: (string|null);

        /** PunchHoleSent nat_type */
        nat_type?: (hbb.NatType|null);

        /** PunchHoleSent version */
        version?: (string|null);

        /** PunchHoleSent upnp_port */
        upnp_port?: (number|null);

        /** PunchHoleSent socket_addr_v6 */
        socket_addr_v6?: (Uint8Array|null);

        /** PunchHoleSent webrtc_sdp_answer */
        webrtc_sdp_answer?: (string|null);
    }

    /** Represents a PunchHoleSent. */
    class PunchHoleSent implements IPunchHoleSent {

        /**
         * Constructs a new PunchHoleSent.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPunchHoleSent);

        /** PunchHoleSent socket_addr. */
        public socket_addr: Uint8Array;

        /** PunchHoleSent id. */
        public id: string;

        /** PunchHoleSent relay_server. */
        public relay_server: string;

        /** PunchHoleSent nat_type. */
        public nat_type: hbb.NatType;

        /** PunchHoleSent version. */
        public version: string;

        /** PunchHoleSent upnp_port. */
        public upnp_port: number;

        /** PunchHoleSent socket_addr_v6. */
        public socket_addr_v6: Uint8Array;

        /** PunchHoleSent webrtc_sdp_answer. */
        public webrtc_sdp_answer: string;

        /**
         * Encodes the specified PunchHoleSent message. Does not implicitly {@link hbb.PunchHoleSent.verify|verify} messages.
         * @param message PunchHoleSent message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPunchHoleSent, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PunchHoleSent message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PunchHoleSent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PunchHoleSent;

        /**
         * Gets the default type url for PunchHoleSent
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a RegisterPk. */
    interface IRegisterPk {

        /** RegisterPk id */
        id?: (string|null);

        /** RegisterPk uuid */
        uuid?: (Uint8Array|null);

        /** RegisterPk pk */
        pk?: (Uint8Array|null);

        /** RegisterPk old_id */
        old_id?: (string|null);

        /** RegisterPk no_register_device */
        no_register_device?: (boolean|null);
    }

    /** Represents a RegisterPk. */
    class RegisterPk implements IRegisterPk {

        /**
         * Constructs a new RegisterPk.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IRegisterPk);

        /** RegisterPk id. */
        public id: string;

        /** RegisterPk uuid. */
        public uuid: Uint8Array;

        /** RegisterPk pk. */
        public pk: Uint8Array;

        /** RegisterPk old_id. */
        public old_id: string;

        /** RegisterPk no_register_device. */
        public no_register_device: boolean;

        /**
         * Encodes the specified RegisterPk message. Does not implicitly {@link hbb.RegisterPk.verify|verify} messages.
         * @param message RegisterPk message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IRegisterPk, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RegisterPk message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RegisterPk
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.RegisterPk;

        /**
         * Gets the default type url for RegisterPk
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a RegisterPkResponse. */
    interface IRegisterPkResponse {

        /** RegisterPkResponse result */
        result?: (hbb.RegisterPkResponse.Result|null);

        /** RegisterPkResponse keep_alive */
        keep_alive?: (number|null);
    }

    /** Represents a RegisterPkResponse. */
    class RegisterPkResponse implements IRegisterPkResponse {

        /**
         * Constructs a new RegisterPkResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IRegisterPkResponse);

        /** RegisterPkResponse result. */
        public result: hbb.RegisterPkResponse.Result;

        /** RegisterPkResponse keep_alive. */
        public keep_alive: number;

        /**
         * Encodes the specified RegisterPkResponse message. Does not implicitly {@link hbb.RegisterPkResponse.verify|verify} messages.
         * @param message RegisterPkResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IRegisterPkResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RegisterPkResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RegisterPkResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.RegisterPkResponse;

        /**
         * Gets the default type url for RegisterPkResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace RegisterPkResponse {

        /** Result enum. */
        enum Result {
            OK = 0,
            UUID_MISMATCH = 2,
            ID_EXISTS = 3,
            TOO_FREQUENT = 4,
            INVALID_ID_FORMAT = 5,
            NOT_SUPPORT = 6,
            SERVER_ERROR = 7,
            NOT_DEPLOYED = 8
        }
    }

    /** Properties of a PunchHoleResponse. */
    interface IPunchHoleResponse {

        /** PunchHoleResponse socket_addr */
        socket_addr?: (Uint8Array|null);

        /** PunchHoleResponse pk */
        pk?: (Uint8Array|null);

        /** PunchHoleResponse failure */
        failure?: (hbb.PunchHoleResponse.Failure|null);

        /** PunchHoleResponse relay_server */
        relay_server?: (string|null);

        /** PunchHoleResponse nat_type */
        nat_type?: (hbb.NatType|null);

        /** PunchHoleResponse is_local */
        is_local?: (boolean|null);

        /** PunchHoleResponse other_failure */
        other_failure?: (string|null);

        /** PunchHoleResponse feedback */
        feedback?: (number|null);

        /** PunchHoleResponse is_udp */
        is_udp?: (boolean|null);

        /** PunchHoleResponse upnp_port */
        upnp_port?: (number|null);

        /** PunchHoleResponse socket_addr_v6 */
        socket_addr_v6?: (Uint8Array|null);

        /** PunchHoleResponse webrtc_sdp_answer */
        webrtc_sdp_answer?: (string|null);
    }

    /** Represents a PunchHoleResponse. */
    class PunchHoleResponse implements IPunchHoleResponse {

        /**
         * Constructs a new PunchHoleResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPunchHoleResponse);

        /** PunchHoleResponse socket_addr. */
        public socket_addr: Uint8Array;

        /** PunchHoleResponse pk. */
        public pk: Uint8Array;

        /** PunchHoleResponse failure. */
        public failure: hbb.PunchHoleResponse.Failure;

        /** PunchHoleResponse relay_server. */
        public relay_server: string;

        /** PunchHoleResponse nat_type. */
        public nat_type?: (hbb.NatType|null);

        /** PunchHoleResponse is_local. */
        public is_local?: (boolean|null);

        /** PunchHoleResponse other_failure. */
        public other_failure: string;

        /** PunchHoleResponse feedback. */
        public feedback: number;

        /** PunchHoleResponse is_udp. */
        public is_udp: boolean;

        /** PunchHoleResponse upnp_port. */
        public upnp_port: number;

        /** PunchHoleResponse socket_addr_v6. */
        public socket_addr_v6: Uint8Array;

        /** PunchHoleResponse webrtc_sdp_answer. */
        public webrtc_sdp_answer: string;

        /** PunchHoleResponse union. */
        public union?: ("nat_type"|"is_local");

        /**
         * Encodes the specified PunchHoleResponse message. Does not implicitly {@link hbb.PunchHoleResponse.verify|verify} messages.
         * @param message PunchHoleResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPunchHoleResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PunchHoleResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PunchHoleResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PunchHoleResponse;

        /**
         * Gets the default type url for PunchHoleResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PunchHoleResponse {

        /** Failure enum. */
        enum Failure {
            ID_NOT_EXIST = 0,
            OFFLINE = 2,
            LICENSE_MISMATCH = 3,
            LICENSE_OVERUSE = 4
        }
    }

    /** Properties of a ConfigUpdate. */
    interface IConfigUpdate {

        /** ConfigUpdate serial */
        serial?: (number|null);

        /** ConfigUpdate rendezvous_servers */
        rendezvous_servers?: (string[]|null);
    }

    /** Represents a ConfigUpdate. */
    class ConfigUpdate implements IConfigUpdate {

        /**
         * Constructs a new ConfigUpdate.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IConfigUpdate);

        /** ConfigUpdate serial. */
        public serial: number;

        /** ConfigUpdate rendezvous_servers. */
        public rendezvous_servers: string[];

        /**
         * Encodes the specified ConfigUpdate message. Does not implicitly {@link hbb.ConfigUpdate.verify|verify} messages.
         * @param message ConfigUpdate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IConfigUpdate, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ConfigUpdate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ConfigUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.ConfigUpdate;

        /**
         * Gets the default type url for ConfigUpdate
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a RequestRelay. */
    interface IRequestRelay {

        /** RequestRelay id */
        id?: (string|null);

        /** RequestRelay uuid */
        uuid?: (string|null);

        /** RequestRelay socket_addr */
        socket_addr?: (Uint8Array|null);

        /** RequestRelay relay_server */
        relay_server?: (string|null);

        /** RequestRelay secure */
        secure?: (boolean|null);

        /** RequestRelay licence_key */
        licence_key?: (string|null);

        /** RequestRelay conn_type */
        conn_type?: (hbb.ConnType|null);

        /** RequestRelay token */
        token?: (string|null);

        /** RequestRelay control_permissions */
        control_permissions?: (hbb.IControlPermissions|null);

        /** RequestRelay controlled_context */
        controlled_context?: (hbb.IControlledContext|null);

        /** RequestRelay switch_code */
        switch_code?: (string|null);
    }

    /** Represents a RequestRelay. */
    class RequestRelay implements IRequestRelay {

        /**
         * Constructs a new RequestRelay.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IRequestRelay);

        /** RequestRelay id. */
        public id: string;

        /** RequestRelay uuid. */
        public uuid: string;

        /** RequestRelay socket_addr. */
        public socket_addr: Uint8Array;

        /** RequestRelay relay_server. */
        public relay_server: string;

        /** RequestRelay secure. */
        public secure: boolean;

        /** RequestRelay licence_key. */
        public licence_key: string;

        /** RequestRelay conn_type. */
        public conn_type: hbb.ConnType;

        /** RequestRelay token. */
        public token: string;

        /** RequestRelay control_permissions. */
        public control_permissions?: (hbb.IControlPermissions|null);

        /** RequestRelay controlled_context. */
        public controlled_context?: (hbb.IControlledContext|null);

        /** RequestRelay switch_code. */
        public switch_code: string;

        /**
         * Encodes the specified RequestRelay message. Does not implicitly {@link hbb.RequestRelay.verify|verify} messages.
         * @param message RequestRelay message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IRequestRelay, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RequestRelay message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RequestRelay
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.RequestRelay;

        /**
         * Gets the default type url for RequestRelay
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a RelayResponse. */
    interface IRelayResponse {

        /** RelayResponse socket_addr */
        socket_addr?: (Uint8Array|null);

        /** RelayResponse uuid */
        uuid?: (string|null);

        /** RelayResponse relay_server */
        relay_server?: (string|null);

        /** RelayResponse id */
        id?: (string|null);

        /** RelayResponse pk */
        pk?: (Uint8Array|null);

        /** RelayResponse refuse_reason */
        refuse_reason?: (string|null);

        /** RelayResponse version */
        version?: (string|null);

        /** RelayResponse feedback */
        feedback?: (number|null);

        /** RelayResponse socket_addr_v6 */
        socket_addr_v6?: (Uint8Array|null);

        /** RelayResponse upnp_port */
        upnp_port?: (number|null);

        /** RelayResponse webrtc_sdp_answer */
        webrtc_sdp_answer?: (string|null);
    }

    /** Represents a RelayResponse. */
    class RelayResponse implements IRelayResponse {

        /**
         * Constructs a new RelayResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IRelayResponse);

        /** RelayResponse socket_addr. */
        public socket_addr: Uint8Array;

        /** RelayResponse uuid. */
        public uuid: string;

        /** RelayResponse relay_server. */
        public relay_server: string;

        /** RelayResponse id. */
        public id?: (string|null);

        /** RelayResponse pk. */
        public pk?: (Uint8Array|null);

        /** RelayResponse refuse_reason. */
        public refuse_reason: string;

        /** RelayResponse version. */
        public version: string;

        /** RelayResponse feedback. */
        public feedback: number;

        /** RelayResponse socket_addr_v6. */
        public socket_addr_v6: Uint8Array;

        /** RelayResponse upnp_port. */
        public upnp_port: number;

        /** RelayResponse webrtc_sdp_answer. */
        public webrtc_sdp_answer: string;

        /** RelayResponse union. */
        public union?: ("id"|"pk");

        /**
         * Encodes the specified RelayResponse message. Does not implicitly {@link hbb.RelayResponse.verify|verify} messages.
         * @param message RelayResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IRelayResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RelayResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RelayResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.RelayResponse;

        /**
         * Gets the default type url for RelayResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SoftwareUpdate. */
    interface ISoftwareUpdate {

        /** SoftwareUpdate url */
        url?: (string|null);
    }

    /** Represents a SoftwareUpdate. */
    class SoftwareUpdate implements ISoftwareUpdate {

        /**
         * Constructs a new SoftwareUpdate.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ISoftwareUpdate);

        /** SoftwareUpdate url. */
        public url: string;

        /**
         * Encodes the specified SoftwareUpdate message. Does not implicitly {@link hbb.SoftwareUpdate.verify|verify} messages.
         * @param message SoftwareUpdate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ISoftwareUpdate, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SoftwareUpdate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SoftwareUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.SoftwareUpdate;

        /**
         * Gets the default type url for SoftwareUpdate
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FetchLocalAddr. */
    interface IFetchLocalAddr {

        /** FetchLocalAddr socket_addr */
        socket_addr?: (Uint8Array|null);

        /** FetchLocalAddr relay_server */
        relay_server?: (string|null);

        /** FetchLocalAddr socket_addr_v6 */
        socket_addr_v6?: (Uint8Array|null);

        /** FetchLocalAddr control_permissions */
        control_permissions?: (hbb.IControlPermissions|null);

        /** FetchLocalAddr controlled_context */
        controlled_context?: (hbb.IControlledContext|null);
    }

    /** Represents a FetchLocalAddr. */
    class FetchLocalAddr implements IFetchLocalAddr {

        /**
         * Constructs a new FetchLocalAddr.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IFetchLocalAddr);

        /** FetchLocalAddr socket_addr. */
        public socket_addr: Uint8Array;

        /** FetchLocalAddr relay_server. */
        public relay_server: string;

        /** FetchLocalAddr socket_addr_v6. */
        public socket_addr_v6: Uint8Array;

        /** FetchLocalAddr control_permissions. */
        public control_permissions?: (hbb.IControlPermissions|null);

        /** FetchLocalAddr controlled_context. */
        public controlled_context?: (hbb.IControlledContext|null);

        /**
         * Encodes the specified FetchLocalAddr message. Does not implicitly {@link hbb.FetchLocalAddr.verify|verify} messages.
         * @param message FetchLocalAddr message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IFetchLocalAddr, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FetchLocalAddr message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FetchLocalAddr
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.FetchLocalAddr;

        /**
         * Gets the default type url for FetchLocalAddr
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a LocalAddr. */
    interface ILocalAddr {

        /** LocalAddr socket_addr */
        socket_addr?: (Uint8Array|null);

        /** LocalAddr local_addr */
        local_addr?: (Uint8Array|null);

        /** LocalAddr relay_server */
        relay_server?: (string|null);

        /** LocalAddr id */
        id?: (string|null);

        /** LocalAddr version */
        version?: (string|null);

        /** LocalAddr socket_addr_v6 */
        socket_addr_v6?: (Uint8Array|null);
    }

    /** Represents a LocalAddr. */
    class LocalAddr implements ILocalAddr {

        /**
         * Constructs a new LocalAddr.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.ILocalAddr);

        /** LocalAddr socket_addr. */
        public socket_addr: Uint8Array;

        /** LocalAddr local_addr. */
        public local_addr: Uint8Array;

        /** LocalAddr relay_server. */
        public relay_server: string;

        /** LocalAddr id. */
        public id: string;

        /** LocalAddr version. */
        public version: string;

        /** LocalAddr socket_addr_v6. */
        public socket_addr_v6: Uint8Array;

        /**
         * Encodes the specified LocalAddr message. Does not implicitly {@link hbb.LocalAddr.verify|verify} messages.
         * @param message LocalAddr message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.ILocalAddr, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a LocalAddr message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns LocalAddr
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.LocalAddr;

        /**
         * Gets the default type url for LocalAddr
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PeerDiscovery. */
    interface IPeerDiscovery {

        /** PeerDiscovery cmd */
        cmd?: (string|null);

        /** PeerDiscovery mac */
        mac?: (string|null);

        /** PeerDiscovery id */
        id?: (string|null);

        /** PeerDiscovery username */
        username?: (string|null);

        /** PeerDiscovery hostname */
        hostname?: (string|null);

        /** PeerDiscovery platform */
        platform?: (string|null);

        /** PeerDiscovery misc */
        misc?: (string|null);
    }

    /** Represents a PeerDiscovery. */
    class PeerDiscovery implements IPeerDiscovery {

        /**
         * Constructs a new PeerDiscovery.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IPeerDiscovery);

        /** PeerDiscovery cmd. */
        public cmd: string;

        /** PeerDiscovery mac. */
        public mac: string;

        /** PeerDiscovery id. */
        public id: string;

        /** PeerDiscovery username. */
        public username: string;

        /** PeerDiscovery hostname. */
        public hostname: string;

        /** PeerDiscovery platform. */
        public platform: string;

        /** PeerDiscovery misc. */
        public misc: string;

        /**
         * Encodes the specified PeerDiscovery message. Does not implicitly {@link hbb.PeerDiscovery.verify|verify} messages.
         * @param message PeerDiscovery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IPeerDiscovery, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PeerDiscovery message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PeerDiscovery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.PeerDiscovery;

        /**
         * Gets the default type url for PeerDiscovery
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an OnlineRequest. */
    interface IOnlineRequest {

        /** OnlineRequest id */
        id?: (string|null);

        /** OnlineRequest peers */
        peers?: (string[]|null);
    }

    /** Represents an OnlineRequest. */
    class OnlineRequest implements IOnlineRequest {

        /**
         * Constructs a new OnlineRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IOnlineRequest);

        /** OnlineRequest id. */
        public id: string;

        /** OnlineRequest peers. */
        public peers: string[];

        /**
         * Encodes the specified OnlineRequest message. Does not implicitly {@link hbb.OnlineRequest.verify|verify} messages.
         * @param message OnlineRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IOnlineRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an OnlineRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OnlineRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.OnlineRequest;

        /**
         * Gets the default type url for OnlineRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an OnlineResponse. */
    interface IOnlineResponse {

        /** OnlineResponse states */
        states?: (Uint8Array|null);
    }

    /** Represents an OnlineResponse. */
    class OnlineResponse implements IOnlineResponse {

        /**
         * Constructs a new OnlineResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IOnlineResponse);

        /** OnlineResponse states. */
        public states: Uint8Array;

        /**
         * Encodes the specified OnlineResponse message. Does not implicitly {@link hbb.OnlineResponse.verify|verify} messages.
         * @param message OnlineResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IOnlineResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an OnlineResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OnlineResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.OnlineResponse;

        /**
         * Gets the default type url for OnlineResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a KeyExchange. */
    interface IKeyExchange {

        /** KeyExchange keys */
        keys?: (Uint8Array[]|null);

        /** KeyExchange version */
        version?: (number|null);

        /** KeyExchange signed_params */
        signed_params?: (Uint8Array|null);
    }

    /** Represents a KeyExchange. */
    class KeyExchange implements IKeyExchange {

        /**
         * Constructs a new KeyExchange.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IKeyExchange);

        /** KeyExchange keys. */
        public keys: Uint8Array[];

        /** KeyExchange version. */
        public version: number;

        /** KeyExchange signed_params. */
        public signed_params: Uint8Array;

        /**
         * Encodes the specified KeyExchange message. Does not implicitly {@link hbb.KeyExchange.verify|verify} messages.
         * @param message KeyExchange message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IKeyExchange, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a KeyExchange message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns KeyExchange
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.KeyExchange;

        /**
         * Gets the default type url for KeyExchange
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a KxParams. */
    interface IKxParams {

        /** KxParams pk */
        pk?: (Uint8Array|null);

        /** KxParams version */
        version?: (number|null);
    }

    /** Represents a KxParams. */
    class KxParams implements IKxParams {

        /**
         * Constructs a new KxParams.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IKxParams);

        /** KxParams pk. */
        public pk: Uint8Array;

        /** KxParams version. */
        public version: number;

        /**
         * Encodes the specified KxParams message. Does not implicitly {@link hbb.KxParams.verify|verify} messages.
         * @param message KxParams message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IKxParams, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a KxParams message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns KxParams
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.KxParams;

        /**
         * Gets the default type url for KxParams
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a HealthCheck. */
    interface IHealthCheck {

        /** HealthCheck token */
        token?: (string|null);
    }

    /** Represents a HealthCheck. */
    class HealthCheck implements IHealthCheck {

        /**
         * Constructs a new HealthCheck.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IHealthCheck);

        /** HealthCheck token. */
        public token: string;

        /**
         * Encodes the specified HealthCheck message. Does not implicitly {@link hbb.HealthCheck.verify|verify} messages.
         * @param message HealthCheck message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IHealthCheck, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HealthCheck message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HealthCheck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.HealthCheck;

        /**
         * Gets the default type url for HealthCheck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a HeaderEntry. */
    interface IHeaderEntry {

        /** HeaderEntry name */
        name?: (string|null);

        /** HeaderEntry value */
        value?: (string|null);
    }

    /** Represents a HeaderEntry. */
    class HeaderEntry implements IHeaderEntry {

        /**
         * Constructs a new HeaderEntry.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IHeaderEntry);

        /** HeaderEntry name. */
        public name: string;

        /** HeaderEntry value. */
        public value: string;

        /**
         * Encodes the specified HeaderEntry message. Does not implicitly {@link hbb.HeaderEntry.verify|verify} messages.
         * @param message HeaderEntry message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IHeaderEntry, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HeaderEntry message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HeaderEntry
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.HeaderEntry;

        /**
         * Gets the default type url for HeaderEntry
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a HttpProxyRequest. */
    interface IHttpProxyRequest {

        /** HttpProxyRequest method */
        method?: (string|null);

        /** HttpProxyRequest path */
        path?: (string|null);

        /** HttpProxyRequest headers */
        headers?: (hbb.IHeaderEntry[]|null);

        /** HttpProxyRequest body */
        body?: (Uint8Array|null);
    }

    /** Represents a HttpProxyRequest. */
    class HttpProxyRequest implements IHttpProxyRequest {

        /**
         * Constructs a new HttpProxyRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IHttpProxyRequest);

        /** HttpProxyRequest method. */
        public method: string;

        /** HttpProxyRequest path. */
        public path: string;

        /** HttpProxyRequest headers. */
        public headers: hbb.IHeaderEntry[];

        /** HttpProxyRequest body. */
        public body: Uint8Array;

        /**
         * Encodes the specified HttpProxyRequest message. Does not implicitly {@link hbb.HttpProxyRequest.verify|verify} messages.
         * @param message HttpProxyRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IHttpProxyRequest, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HttpProxyRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HttpProxyRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.HttpProxyRequest;

        /**
         * Gets the default type url for HttpProxyRequest
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a HttpProxyResponse. */
    interface IHttpProxyResponse {

        /** HttpProxyResponse status */
        status?: (number|null);

        /** HttpProxyResponse headers */
        headers?: (hbb.IHeaderEntry[]|null);

        /** HttpProxyResponse body */
        body?: (Uint8Array|null);

        /** HttpProxyResponse error */
        error?: (string|null);
    }

    /** Represents a HttpProxyResponse. */
    class HttpProxyResponse implements IHttpProxyResponse {

        /**
         * Constructs a new HttpProxyResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IHttpProxyResponse);

        /** HttpProxyResponse status. */
        public status: number;

        /** HttpProxyResponse headers. */
        public headers: hbb.IHeaderEntry[];

        /** HttpProxyResponse body. */
        public body: Uint8Array;

        /** HttpProxyResponse error. */
        public error: string;

        /**
         * Encodes the specified HttpProxyResponse message. Does not implicitly {@link hbb.HttpProxyResponse.verify|verify} messages.
         * @param message HttpProxyResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IHttpProxyResponse, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HttpProxyResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HttpProxyResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.HttpProxyResponse;

        /**
         * Gets the default type url for HttpProxyResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an IceCandidate. */
    interface IIceCandidate {

        /** IceCandidate id */
        id?: (string|null);

        /** IceCandidate socket_addr */
        socket_addr?: (Uint8Array|null);

        /** IceCandidate session_key */
        session_key?: (string|null);

        /** IceCandidate candidate */
        candidate?: (string|null);
    }

    /** Represents an IceCandidate. */
    class IceCandidate implements IIceCandidate {

        /**
         * Constructs a new IceCandidate.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IIceCandidate);

        /** IceCandidate id. */
        public id: string;

        /** IceCandidate socket_addr. */
        public socket_addr: Uint8Array;

        /** IceCandidate session_key. */
        public session_key: string;

        /** IceCandidate candidate. */
        public candidate: string;

        /**
         * Encodes the specified IceCandidate message. Does not implicitly {@link hbb.IceCandidate.verify|verify} messages.
         * @param message IceCandidate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IIceCandidate, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an IceCandidate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns IceCandidate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.IceCandidate;

        /**
         * Gets the default type url for IceCandidate
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a RendezvousMessage. */
    interface IRendezvousMessage {

        /** RendezvousMessage register_peer */
        register_peer?: (hbb.IRegisterPeer|null);

        /** RendezvousMessage register_peer_response */
        register_peer_response?: (hbb.IRegisterPeerResponse|null);

        /** RendezvousMessage punch_hole_request */
        punch_hole_request?: (hbb.IPunchHoleRequest|null);

        /** RendezvousMessage punch_hole */
        punch_hole?: (hbb.IPunchHole|null);

        /** RendezvousMessage punch_hole_sent */
        punch_hole_sent?: (hbb.IPunchHoleSent|null);

        /** RendezvousMessage punch_hole_response */
        punch_hole_response?: (hbb.IPunchHoleResponse|null);

        /** RendezvousMessage fetch_local_addr */
        fetch_local_addr?: (hbb.IFetchLocalAddr|null);

        /** RendezvousMessage local_addr */
        local_addr?: (hbb.ILocalAddr|null);

        /** RendezvousMessage configure_update */
        configure_update?: (hbb.IConfigUpdate|null);

        /** RendezvousMessage register_pk */
        register_pk?: (hbb.IRegisterPk|null);

        /** RendezvousMessage register_pk_response */
        register_pk_response?: (hbb.IRegisterPkResponse|null);

        /** RendezvousMessage software_update */
        software_update?: (hbb.ISoftwareUpdate|null);

        /** RendezvousMessage request_relay */
        request_relay?: (hbb.IRequestRelay|null);

        /** RendezvousMessage relay_response */
        relay_response?: (hbb.IRelayResponse|null);

        /** RendezvousMessage test_nat_request */
        test_nat_request?: (hbb.ITestNatRequest|null);

        /** RendezvousMessage test_nat_response */
        test_nat_response?: (hbb.ITestNatResponse|null);

        /** RendezvousMessage peer_discovery */
        peer_discovery?: (hbb.IPeerDiscovery|null);

        /** RendezvousMessage online_request */
        online_request?: (hbb.IOnlineRequest|null);

        /** RendezvousMessage online_response */
        online_response?: (hbb.IOnlineResponse|null);

        /** RendezvousMessage key_exchange */
        key_exchange?: (hbb.IKeyExchange|null);

        /** RendezvousMessage hc */
        hc?: (hbb.IHealthCheck|null);

        /** RendezvousMessage http_proxy_request */
        http_proxy_request?: (hbb.IHttpProxyRequest|null);

        /** RendezvousMessage http_proxy_response */
        http_proxy_response?: (hbb.IHttpProxyResponse|null);

        /** RendezvousMessage ice_candidate */
        ice_candidate?: (hbb.IIceCandidate|null);
    }

    /** Represents a RendezvousMessage. */
    class RendezvousMessage implements IRendezvousMessage {

        /**
         * Constructs a new RendezvousMessage.
         * @param [properties] Properties to set
         */
        constructor(properties?: hbb.IRendezvousMessage);

        /** RendezvousMessage register_peer. */
        public register_peer?: (hbb.IRegisterPeer|null);

        /** RendezvousMessage register_peer_response. */
        public register_peer_response?: (hbb.IRegisterPeerResponse|null);

        /** RendezvousMessage punch_hole_request. */
        public punch_hole_request?: (hbb.IPunchHoleRequest|null);

        /** RendezvousMessage punch_hole. */
        public punch_hole?: (hbb.IPunchHole|null);

        /** RendezvousMessage punch_hole_sent. */
        public punch_hole_sent?: (hbb.IPunchHoleSent|null);

        /** RendezvousMessage punch_hole_response. */
        public punch_hole_response?: (hbb.IPunchHoleResponse|null);

        /** RendezvousMessage fetch_local_addr. */
        public fetch_local_addr?: (hbb.IFetchLocalAddr|null);

        /** RendezvousMessage local_addr. */
        public local_addr?: (hbb.ILocalAddr|null);

        /** RendezvousMessage configure_update. */
        public configure_update?: (hbb.IConfigUpdate|null);

        /** RendezvousMessage register_pk. */
        public register_pk?: (hbb.IRegisterPk|null);

        /** RendezvousMessage register_pk_response. */
        public register_pk_response?: (hbb.IRegisterPkResponse|null);

        /** RendezvousMessage software_update. */
        public software_update?: (hbb.ISoftwareUpdate|null);

        /** RendezvousMessage request_relay. */
        public request_relay?: (hbb.IRequestRelay|null);

        /** RendezvousMessage relay_response. */
        public relay_response?: (hbb.IRelayResponse|null);

        /** RendezvousMessage test_nat_request. */
        public test_nat_request?: (hbb.ITestNatRequest|null);

        /** RendezvousMessage test_nat_response. */
        public test_nat_response?: (hbb.ITestNatResponse|null);

        /** RendezvousMessage peer_discovery. */
        public peer_discovery?: (hbb.IPeerDiscovery|null);

        /** RendezvousMessage online_request. */
        public online_request?: (hbb.IOnlineRequest|null);

        /** RendezvousMessage online_response. */
        public online_response?: (hbb.IOnlineResponse|null);

        /** RendezvousMessage key_exchange. */
        public key_exchange?: (hbb.IKeyExchange|null);

        /** RendezvousMessage hc. */
        public hc?: (hbb.IHealthCheck|null);

        /** RendezvousMessage http_proxy_request. */
        public http_proxy_request?: (hbb.IHttpProxyRequest|null);

        /** RendezvousMessage http_proxy_response. */
        public http_proxy_response?: (hbb.IHttpProxyResponse|null);

        /** RendezvousMessage ice_candidate. */
        public ice_candidate?: (hbb.IIceCandidate|null);

        /** RendezvousMessage union. */
        public union?: ("register_peer"|"register_peer_response"|"punch_hole_request"|"punch_hole"|"punch_hole_sent"|"punch_hole_response"|"fetch_local_addr"|"local_addr"|"configure_update"|"register_pk"|"register_pk_response"|"software_update"|"request_relay"|"relay_response"|"test_nat_request"|"test_nat_response"|"peer_discovery"|"online_request"|"online_response"|"key_exchange"|"hc"|"http_proxy_request"|"http_proxy_response"|"ice_candidate");

        /**
         * Encodes the specified RendezvousMessage message. Does not implicitly {@link hbb.RendezvousMessage.verify|verify} messages.
         * @param message RendezvousMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: hbb.IRendezvousMessage, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RendezvousMessage message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RendezvousMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): hbb.RendezvousMessage;

        /**
         * Gets the default type url for RendezvousMessage
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }
}
