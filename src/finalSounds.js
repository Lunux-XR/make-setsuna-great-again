// 试玩服务或 GitHub Pages 生成文件名清单，只在合成时加载抽到的音频。
let finalSoundNames;
const finalSoundListReady = fetch('src/final-sounds.json')
    .then(function (response) {
        if (!response.ok) return [];
        return response.json();
    })
    .then(function (names) {
        if (!Array.isArray(names)) return [];
        return names.filter(function (name) {
            return typeof name === 'string' && !name.startsWith('.') &&
                !/[\\/]/.test(name) && /\.(m4a|mp3|wav|ogg)$/i.test(name);
        });
    })
    .catch(function () { return []; })
    .then(function (names) { finalSoundNames = names; });

let longSoundRequest = 0;
let playingLongSoundId = null;

function stopPlayingLongSound() {
    if (playingLongSoundId !== null) {
        cc.audioEngine.stop(playingLongSoundId);
        playingLongSoundId = null;
    }
}

function stopLongGameSound() {
    ++longSoundRequest;
    stopPlayingLongSound();
}

function loadLongGameSound(request, url, type, onFailure) {
    cc.loader.load({ url: url, type: type }, function (error, clip) {
        // 后触发的音效或离开场景都可以使这次加载失效。
        if (request !== longSoundRequest) return;
        if (error || !clip) {
            if (onFailure) onFailure();
            return;
        }
        stopPlayingLongSound();
        playingLongSoundId = cc.audioEngine.play(clip, false, 1);
    });
}

function playHeightWarningSound() {
    const request = ++longSoundRequest;
    loadLongGameSound(request, '使用中/音效/高度预警.m4a', 'm4a');
}

function playFinalMergeSound() {
    if (finalSoundNames && !finalSoundNames.length) return;
    const request = ++longSoundRequest;
    finalSoundListReady.then(function () {
        if (request !== longSoundRequest) return;
        var remaining = finalSoundNames.slice();

        function playOne() {
            if (!remaining.length) return;
            var index = Math.floor(Math.random() * remaining.length);
            var name = remaining.splice(index, 1)[0];
            var url = '使用中/音效/最终合成/' + encodeURIComponent(name);
            var type = name.slice(name.lastIndexOf('.') + 1).toLowerCase();
            loadLongGameSound(request, url, type, playOne);
        }
        playOne();
    });
}
