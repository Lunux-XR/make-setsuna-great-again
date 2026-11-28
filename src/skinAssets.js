// 场景和预制件仍使用 Cocos 的资源编号；只替换图片和音效的实际文件路径。
function useSkinAssets(library) {
    var files = {
        "res/raw-assets/86/86a35167-1a64-4346-ac38-44ea77b43861": "合成特效/果肉碎片/01",
        "res/raw-assets/55/554774b4-b2c1-4539-9786-b4e42401abc4": "合成特效/果肉碎片/02",
        "res/raw-assets/69/69b660e0-4cf7-4586-af31-27cc48947b8d": "合成特效/果肉碎片/03",
        "res/raw-assets/8e/8e5d5af5-708e-4a2b-967d-5765b8411e4f": "合成特效/果肉碎片/04",
        "res/raw-assets/68/68241990-57fc-43aa-bf28-edc78c6808ff": "合成特效/果肉碎片/05",
        "res/raw-assets/ae/aed1aa25-ff42-45fd-a79c-f099e49de29e": "合成特效/果肉碎片/06",
        "res/raw-assets/97/9742ffbb-2412-47bd-bcbb-00967c943edb": "合成特效/果肉碎片/07",
        "res/raw-assets/c2/c21d0b8e-3640-486c-afb5-636deed5f6b8": "合成特效/果肉碎片/08",
        "res/raw-assets/4b/4bbcda1e-9eb4-4f56-94f8-b72a7422260c": "合成特效/果肉碎片/09",
        "res/raw-assets/8e/8ea9800f-272d-4494-99d4-e53d5599eefe": "合成特效/果肉碎片/10-11",
        "res/raw-assets/4e/4e19a181-af6e-4ef1-8adc-6babec1773c0": "合成特效/果汁底纹/01",
        "res/raw-assets/db/dbdf0ff3-7b61-490f-955a-7984336c571a": "合成特效/果汁底纹/02",
        "res/raw-assets/64/643437d2-b6fa-406a-813d-568749e085d2": "合成特效/果汁底纹/03",
        "res/raw-assets/2d/2d5160a3-03a4-4f60-9354-3b4e772008b1": "合成特效/果汁底纹/04",
        "res/raw-assets/a7/a798cd25-4145-4b0b-bffd-472f42977e9f": "合成特效/果汁底纹/05",
        "res/raw-assets/a9/a98f13b0-c9f9-45c1-a728-466e72938bbc": "合成特效/果汁底纹/06",
        "res/raw-assets/bb/bb85caad-191e-40b6-b95d-7eb5da61503f": "合成特效/果汁底纹/07",
        "res/raw-assets/b7/b791fe71-a679-4bb6-b434-89872b64590a": "合成特效/果汁底纹/08",
        "res/raw-assets/b1/b139d8b5-98b3-441d-a0ef-3d1739a54f67": "合成特效/果汁底纹/09",
        "res/raw-assets/ea/ea74bb16-a964-4553-b051-74e2b6823e74": "合成特效/果汁底纹/10-11",
        "res/raw-assets/95/954e1838-6f16-4b94-855a-e2edabe0a97b": "合成特效/果汁飞溅/01",
        "res/raw-assets/17/17e2847d-2998-4ef4-96d5-eefe31137c30": "合成特效/果汁飞溅/02",
        "res/raw-assets/6f/6f8e281b-5650-4b5e-a1fe-397521d705d0": "合成特效/果汁飞溅/03",
        "res/raw-assets/be/be48cbf7-99c4-4a84-8f46-d121ac8bd575": "合成特效/果汁飞溅/04",
        "res/raw-assets/e4/e49accbe-a5e2-4d4c-9249-4ce926d9b997": "合成特效/果汁飞溅/05",
        "res/raw-assets/ff/ff04abf0-e33f-4321-be10-9490ce3b6547": "合成特效/果汁飞溅/06",
        "res/raw-assets/80/8006b403-caef-4f84-9d19-f3aad560db3d": "合成特效/果汁飞溅/07",
        "res/raw-assets/e5/e527d98d-fe10-4e39-a9fe-e600554e0c43": "合成特效/果汁飞溅/08",
        "res/raw-assets/3e/3e5fe49c-0083-4a31-b7e9-df83ffbaeab0": "合成特效/果汁飞溅/09",
        "res/raw-assets/00/00fc415f-8c49-4e58-877d-075cc11bae4a": "合成特效/果汁飞溅/10-11",
        "res/raw-assets/18/187640ff-894f-47fb-b3a1-874e0688f231": "合成特效/装饰/冰圈",
        "res/raw-assets/44/4482cf48-850b-4221-b0de-ae7559aeb54c": "合成特效/装饰/彩带",
        "res/raw-assets/5f/5f932042-0f42-44fa-9f47-e3ea49850807": "合成特效/装饰/彩纸1",
        "res/raw-assets/13/137b8bd7-03dc-47be-94d1-efd7ac5d0a74": "合成特效/装饰/彩纸2",
        "res/raw-assets/e9/e944e1cb-fa9f-48c7-90c4-c05fef3176fc": "合成特效/装饰/彩纸3",
        "res/raw-assets/ff/ff18081c-bd9d-48b9-8459-f6916cd20c0e": "合成特效/装饰/彩纸4",
        "res/raw-assets/19/190ae658-5d64-44b1-ba46-6e85eb3063f9": "合成特效/装饰/彩纸5",
        "res/raw-assets/d7/d77514d7-e7ca-4c9e-b0f8-fe61b8e79382": "合成特效/装饰/彩纸6",
        "res/raw-assets/e3/e3eb16da-9ad7-4234-9970-89162d72e3bf": "合成特效/装饰/彩纸7",
        "res/raw-assets/53/53e8e9ea-a7ad-4d7d-ba2f-2068f3e65ef6": "合成特效/装饰/花朵",
        "res/raw-assets/ad/ad16ccdc-975e-4393-ae7b-8ac79c3795f2": "合成图案/01",
        "res/raw-assets/0c/0cbb3dbb-2a85-42a5-be21-9839611e5af7": "合成图案/02",
        "res/raw-assets/d0/d0c676e4-0956-4a03-90af-fee028cfabe4": "合成图案/03",
        "res/raw-assets/74/74237057-2880-4e1f-8a78-6d8ef00a1f5f": "合成图案/04",
        "res/raw-assets/13/132ded82-3e39-4e2e-bc34-fc934870f84c": "合成图案/05",
        "res/raw-assets/03/03c33f55-5932-4ff7-896b-814ba3a8edb8": "合成图案/06",
        "res/raw-assets/66/665a0ec9-6c43-4858-974c-025514f2a0e7": "合成图案/07",
        "res/raw-assets/84/84bc9d40-83d0-480c-b46a-3ef59e603e14": "合成图案/08",
        "res/raw-assets/5f/5fa0264d-acbf-4a7b-8923-c106ec3b9215": "合成图案/09",
        "res/raw-assets/56/564ba620-6a55-4cbe-a5a6-6fa3edd80151": "合成图案/10",
        "res/raw-assets/50/5035266c-8df3-4236-8d82-a375e97a0d9c": "合成图案/11",
        "res/raw-assets/bc/bcb2c9bc-a01c-409c-8984-4712446e1f05": "界面/宝箱",
        "res/raw-assets/a8/a8027877-d8d6-4645-97a0-52d4a0123dba": "界面/纯色底图",
        "res/raw-assets/47/4756311b-4364-4160-bc7e-299876f49770": "界面/福利按钮1",
        "res/raw-assets/8c/8c52a851-9969-4702-9997-0a2ca9f43773": "界面/福利按钮2",
        "res/raw-assets/bd/bd585caf-7451-49a1-b2c5-d0f89ed0c6bd": "界面/横幅",
        "res/raw-assets/a7/a7de1099-ffab-450b-8db5-54b51514fd54": "界面/继续按钮",
        "res/raw-assets/e9/e9c8144d-05c4-4201-b69a-1594a0888b1a": "界面/奖杯",
        "res/raw-assets/4b/4b19a79e-5566-42aa-bf99-75ec53f78a94": "界面/警戒虚线",
        "res/raw-assets/02/0275e94c-56a7-410f-bd1a-fc7483f7d14a": "界面/默认纯色纹理",
        "res/raw-assets/b0/b0dd9862-1b33-4857-87f3-0d45f325f63b": "界面/内环",
        "res/raw-assets/86/868c3162-bc78-4c7f-a8a7-0cb2282700f6": "界面/数字图集/成功数字",
        "res/raw-assets/cc/ccecca49-49b4-4c77-97cc-701fdb6f39d9": "界面/数字图集/分数数字",
        "res/raw-assets/d4/d4dbb246-a76f-470f-8c62-40758dc478f6": "界面/数字图集/连击数字",
        "res/raw-assets/eb/ebc8d774-5965-416e-96f8-8b44c552570f": "界面/数字图集/数字-11111",
        "res/raw-assets/a5/a5313013-8d03-4fb7-8ef7-e940c227cc61": "界面/数字图集/数字-num1",
        "res/raw-assets/9e/9ed91ad5-dc75-48f7-b1dd-30dc29048969": "界面/外环",
        "res/raw-assets/85/856267d0-6891-4660-a28a-3eb110bf6395": "界面/游戏背景",
        "res/raw-assets/c1/c15f3ea5-f9a0-4e70-b5b3-565ede11df1c": "界面/指引手1",
        "res/raw-assets/b3/b31f518e-342c-453f-8246-0e061947e3e6": "界面/指引手2",
        "res/raw-assets/55/55076d53-f1fd-40fd-97fc-3a14ca11a10a": "界面/主页按钮",
        "res/raw-assets/eb/ebdc0e91-9eb2-40b6-8211-5061a73bb542": "界面/桌面",
        "res/raw-assets/d2/d2cb5a4f-1334-4eab-8578-a76aa028644e": "音效/备用音效-合成",
        "res/raw-assets/f2/f26ac5a6-b8e1-480f-b741-cf0608b83bb0": "音效/普通合成1及庆祝彩带",
        "res/raw-assets/bb/bb54cc4f-da05-430f-be09-a0dab6473562": "音效/普通合成2",
        "res/raw-assets/d3/d314aef5-920d-44f4-aa26-423c3664acc6": "音效/首次碰底",
        "res/raw-assets/a7/a74390ae-6d68-48d1-ad36-f652a43b8694": "音效/最终合成"
    };
    var originalPath = library.getLibUrlNoExt;
    library.getLibUrlNoExt = function (uuid, nativeFile) {
        var path = originalPath.call(this, uuid, nativeFile);
        if (nativeFile && files[path]) {
            return '使用中/' + files[path];
        }
        return path;
    };
}

// Cocos 的场景记录了每一级的裁切区域。先把新图放回对应的画布，再交给引擎裁切。
function fitFruitImages(loader) {
    var frameSizes = {
        '使用中/合成图案/01.png': [52, 52],
        '使用中/合成图案/02.png': [80, 80],
        '使用中/合成图案/03.png': [108, 108],
        '使用中/合成图案/04.png': [119, 119],
        '使用中/合成图案/05.png': [153, 152],
        '使用中/合成图案/06.png': [183, 183],
        '使用中/合成图案/07.png': [193, 193],
        '使用中/合成图案/08.png': [258, 258],
        '使用中/合成图案/09.png': [308, 308],
        '使用中/合成图案/10.png': [308, 309],
        '使用中/合成图案/11.png': [408, 408]
    };

    loader.insertPipeAfter(loader.downloader, {
        id: 'FitFruitImages',
        handle: function (item) {
            var size = frameSizes[item.url];
            if (!size || !(item._owner instanceof cc.Texture2D)) return null;
            var image = item.content;
            if (image.naturalWidth === size[0] && image.naturalHeight === size[1]) return null;

            var canvas = document.createElement('canvas');
            canvas.width = size[0];
            canvas.height = size[1];
            var scale = Math.min(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
            var width = image.naturalWidth * scale;
            var height = image.naturalHeight * scale;
            var context = canvas.getContext('2d');
            context.imageSmoothingQuality = 'high';
            context.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
            return canvas;
        }
    });
}
