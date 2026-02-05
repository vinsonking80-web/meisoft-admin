const defaultStyle = {
    whiteSpace: 'nowrap',
    fontWeight: 'bold'
}

// 超过 6个字显示...
export default {
    name: 'overWord',
    props: {
        text: {
            type: String,
            default: ''
        },
        size: {
            type: Number,
            default: 7
        },
        customStyle: {
            type: Object,
            default: () => ({})
        }

    },
    computed: {
        overSize() {
            if (this.text) {
                return (this.text.length) > this.size ? this.text.slice(0, this.size) + '...' : this.text
            } else {
                return ''
            }
        },
        style() {
            return Object.assign(defaultStyle, this.customStyle)
        }
    },
    render() {
        return (<span style={this.style}>
            {this.overSize}
        </span>)
    }
}