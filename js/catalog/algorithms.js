const PGC_INBETWEEN_LENGTH_MIN = 2;
const PGC_HIDE_AMOUNT_MIN = 2;

/**
 * ![diagram](https://c.tenor.com/LOrC1FwduFsAAAAC/tenor.gif)
 * ![diagram](https://media.discordapp.net/attachments/1010600758523211827/1584292990971543582/957929174_1803593905102823_4610228388131803193_n.gif?ex=6b297f53&is=6b282dd3&hm=a20a317ad76dc9b46f4b71ec84c0a24a310edd2b9ed8d293a44029f87ed1ec1c)
 * ![diagram](https://media.discordapp.net/attachments/1010600758523211827/1584292990581604432/954541907_1485322264670685_6087457186928060050_n.gif?ex=6b297f53&is=6b282dd3&hm=41958f1db8e0dd9291b17e67c91a2689b4df0f79c94aa78a6177d160e22effa3)
 * ![diagram](https://media.discordapp.net/attachments/1010600758523211827/1584292991949086730/957695354_1145851668255014_7133379358536748893_n.gif?ex=6b297f54&is=6b282dd4&hm=4c9d3ee1f4b92152f72726d8462bee4036f692a62a84323d7c97b97b3f66d875)
 * ![diagram](https://media.discordapp.net/attachments/1010600758523211827/1584292991265280211/957144632_4718671671685874_2990523421510582233_n.gif?ex=6b297f53&is=6b282dd3&hm=7899508a66b7859d82c0cae2b1125dfc76fedf26d963cdb673a5ff5aa4c89c3d)
 * ![diagram](https://media.discordapp.net/attachments/1010600758523211827/1584292991617597450/955996029_1151823980810669_3613050080736929724_n.gif?ex=6b297f53&is=6b282dd3&hm=76c72ed1ef1407cf72f2057f523e656a624bca3d027b622d315c818ba810087a)
 * ![diagram](https://media.discordapp.net/attachments/1010600758523211827/1584292992628432936/956175228_1037365322741692_5160175420601349833_n.gif?ex=6b297f54&is=6b282dd4&hm=b09d158bd89dd5754c0c51e30f1e4c53e459995f562bd1f5a8fd7731df0cdecf)
 * ![diagram](https://media.discordapp.net/attachments/1010600758523211827/1584292992242683925/957978270_1477468251262063_6817347235861822969_n.gif?ex=6b297f54&is=6b282dd4&hm=f36435593b9beebfc2497441a8e45478ea7cb935a0d4a9a2dfaae1f679c23aae)
 *
 * function priorities: hideAmount > inbetweenLength > border. less important values may be changed inside the function depending on count.
 * @param {number} count - pages count.
 * @param {number} number - selected page.
 * @param {number} hideAmount - how many numbers to hide either from one or both sides.
 * @param {number} inbetweenLength - how many numbers to show inbetween.
 */
export function pageRangeClamping(count, number, hideAmount = PGC_HIDE_AMOUNT_MIN, inbetweenLength = PGC_INBETWEEN_LENGTH_MIN) {
    const order = [];

    if (count < 8) {
        for (let i = 0; i < count; i++) {
            order[i] = i + 1;
        }
    }
    else {
        hideAmount = Math.max(PGC_HIDE_AMOUNT_MIN, hideAmount);
        inbetweenLength = Math.max(PGC_INBETWEEN_LENGTH_MIN, inbetweenLength);

        const border = 1;

        const min = hideAmount + border;
        const fullLength = inbetweenLength + border * 2;

        order[0] = 1;
        order[fullLength - 1] = count;

        if (number <= min) {
            for (let i = 0; i < inbetweenLength; i++) {
                order[i + border] = i + border + 1;
            }

            // place -1 (aka an '...' string) at the end before last element
            order.splice(length - 1, 0, -1);
        }
        else if (number > min && number <= count - min) {
            const maxStart = count - hideAmount - inbetweenLength;
            const numberToUse = Math.min(maxStart, number);

            for (let i = 0; i < inbetweenLength; i++) {
                order[i + border] = numberToUse + i;
            }

            // place -1 (aka an '...' string) at the end before last element
            order.splice(length - 1, 0, -1);
            // place -1 (aka an '...' string) at the start after first element
            order.splice(1, 0, -1);
        }
        else if (number > count - min) {
            for (let i = 0; i < inbetweenLength; i++) {
                const index = inbetweenLength - i;

                order[i + border] = count - index;
            }

            // place -1 (aka an '...' string) at the start after first element
            order.splice(1, 0, -1);
        }
    }

    return order;
}
